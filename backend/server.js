import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import pg from "pg";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.set("trust proxy", 1);
const isProd = process.env.NODE_ENV === "production";
const required = ["DATABASE_URL", "JWT_SECRET", "OTP_SECRET", "RESEND_API_KEY", "EMAIL_FROM"];
for (const key of required) if (!process.env[key]) console.warn(`Missing environment variable: ${key}`);

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isProd ? { rejectUnauthorized: false } : undefined,
  max: 10,
  idleTimeoutMillis: 30000
});

const allowedOrigins = new Set([
  "https://keerrthanahey.github.io",
  "http://localhost:5173",
  ...(process.env.FRONTEND_ORIGIN || "").split(",").map(x => x.trim()).filter(Boolean)
]);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CSI membership API."));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  maxAge: 86400
}));
app.use(express.json({ limit: "20kb" }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-7", legacyHeaders: false });
const emailPattern = /^[^\s@]+@(?:vitstudent\.ac\.in|vit\.ac\.in)$/i;
const normalizeEmail = value => String(value || "").trim().toLowerCase();
const testRecipient = normalizeEmail(process.env.RESEND_TEST_EMAIL);
const isAllowedEmail = email => emailPattern.test(email) || Boolean(testRecipient && email === testRecipient);
const hashOtp = (email, code) => createHmac("sha256", process.env.OTP_SECRET).update(`${email}:${code}`).digest("hex");
const sameHash = (a, b) => {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
};

async function sendOtp(email, code) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: [email],
      subject: "Your CSI VIT Chennai verification code",
      html: `<div style="font-family:Arial,sans-serif;background:#080b13;color:#eef3ff;padding:32px;border-radius:16px"><p style="letter-spacing:3px;color:#a9c5ff">CSI VIT CHENNAI</p><h2>Verify your email</h2><p>Use this one-time code to continue to the CSI member portal:</p><div style="font-size:32px;font-weight:700;letter-spacing:10px;padding:18px 0;color:#c9d9ff">${code}</div><p>This code expires in 10 minutes. If you did not request it, ignore this email.</p></div>`
    })
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("Resend delivery failed:", response.status, detail);
    throw new Error("We couldn't send the verification email. Please try again shortly.");
  }
}

function requireAuth(req, res, next) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "Please verify your VIT email to continue." });
  try {
    req.member = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Your session has expired. Please sign in again." });
  }
}

app.get("/health", async (_req, res) => {
  try { await pool.query("SELECT 1"); res.json({ ok: true, service: "CSI Membership API" }); }
  catch { res.status(503).json({ ok: false }); }
});

app.post("/api/auth/request-otp", authLimiter, async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body?.email);
    if (!isAllowedEmail(email)) return res.status(400).json({ error: "Use your official VIT email address." });
    if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return res.status(503).json({ error: "Email verification is not configured yet. Please contact the CSI team." });

    const recent = await pool.query(
      "SELECT COUNT(*)::int AS count, MAX(created_at) AS latest FROM email_otps WHERE email = $1 AND created_at > NOW() - INTERVAL '1 hour'",
      [email]
    );
    if (recent.rows[0].latest && Date.now() - new Date(recent.rows[0].latest).getTime() < 60000) {
      return res.status(429).json({ error: "Please wait one minute before requesting another code." });
    }
    if (recent.rows[0].count >= 5) return res.status(429).json({ error: "Too many verification requests. Try again in an hour." });

    const code = String(randomInt(0, 1000000)).padStart(6, "0");
    await pool.query(
      "INSERT INTO email_otps(email, code_hash, expires_at) VALUES($1, $2, NOW() + INTERVAL '10 minutes')",
      [email, hashOtp(email, code)]
    );
    await sendOtp(email, code);
    res.json({ ok: true, message: "A verification code has been sent to your VIT email." });
  } catch (error) { next(error); }
});

app.post("/api/auth/verify-otp", authLimiter, async (req, res, next) => {
  const client = await pool.connect();
  try {
    const email = normalizeEmail(req.body?.email);
    const code = String(req.body?.code || "").trim();
    if (!isAllowedEmail(email) || !/^\d{6}$/.test(code)) return res.status(400).json({ error: "Enter the valid 6-digit code sent to your VIT email." });

    await client.query("BEGIN");
    const found = await client.query(
      "SELECT id, code_hash, expires_at, attempts FROM email_otps WHERE email = $1 AND consumed_at IS NULL ORDER BY created_at DESC LIMIT 1 FOR UPDATE",
      [email]
    );
    const otp = found.rows[0];
    if (!otp || new Date(otp.expires_at).getTime() < Date.now() || otp.attempts >= 5) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "This code has expired or is no longer valid. Request a new one." });
    }
    const valid = sameHash(otp.code_hash, hashOtp(email, code));
    if (!valid) {
      await client.query("UPDATE email_otps SET attempts = attempts + 1 WHERE id = $1", [otp.id]);
      await client.query("COMMIT");
      return res.status(400).json({ error: "Incorrect verification code. Please check and try again." });
    }
    await client.query("UPDATE email_otps SET consumed_at = NOW() WHERE id = $1", [otp.id]);
    const userResult = await client.query(
      "INSERT INTO member_users(email) VALUES($1) ON CONFLICT(email) DO UPDATE SET email_verified_at = NOW() RETURNING id, email",
      [email]
    );
    await client.query("COMMIT");
    const user = userResult.rows[0];
    const token = jwt.sign({ sub: String(user.id), email: user.email }, process.env.JWT_SECRET, { expiresIn: "4h", issuer: "csi-vitc-membership" });
    const profileResult = await pool.query(
      "SELECT full_name, email, registration_number, branch, study_year, interests, created_at FROM member_profiles WHERE user_id = $1",
      [user.id]
    );
    res.json({ ok: true, token, user: { email: user.email }, profile: profileResult.rows[0] || null });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    next(error);
  } finally { client.release(); }
});

app.get("/api/profile", requireAuth, async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT full_name, email, registration_number, branch, study_year, interests, created_at FROM member_profiles p JOIN member_users u ON u.id = p.user_id WHERE p.user_id = $1",
      [Number(req.member.sub)]
    );
    res.json({ profile: rows[0] || null });
  } catch (error) { next(error); }
});

app.post("/api/profile", requireAuth, async (req, res, next) => {
  try {
    const fullName = String(req.body?.full_name || "").trim();
    const registrationNumber = String(req.body?.registration_number || "").trim().toUpperCase();
    const branch = String(req.body?.branch || "").trim();
    const studyYear = String(req.body?.study_year || "").trim();
    const interests = Array.isArray(req.body?.interests) ? req.body.interests.map(x => String(x).trim()).filter(Boolean).slice(0, 12) : [];
    if (!fullName || !registrationNumber || !branch || !studyYear) return res.status(400).json({ error: "Complete your name, registration number, branch and year." });
    if (fullName.length > 100 || registrationNumber.length > 30 || branch.length > 100 || studyYear.length > 30) return res.status(400).json({ error: "One or more fields are too long." });

    const { rows } = await pool.query(
      `INSERT INTO member_profiles(user_id, full_name, registration_number, branch, study_year, interests)
       VALUES($1, $2, $3, $4, $5, $6)
       ON CONFLICT(user_id) DO UPDATE SET full_name = EXCLUDED.full_name, registration_number = EXCLUDED.registration_number,
       branch = EXCLUDED.branch, study_year = EXCLUDED.study_year, interests = EXCLUDED.interests, updated_at = NOW()
       RETURNING full_name, registration_number, branch, study_year, interests, created_at`,
      [Number(req.member.sub), fullName, registrationNumber, branch, studyYear, interests]
    );
    res.json({ ok: true, profile: { ...rows[0], email: req.member.email } });
  } catch (error) {
    if (error.code === "23505") return res.status(409).json({ error: "That registration number is already linked to another member." });
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error("CSI API error:", error);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

async function start() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const schema = await readFile(path.join(__dirname, "schema.sql"), "utf8");
  await pool.query(schema);
  const port = Number(process.env.PORT || 10000);
  app.listen(port, "0.0.0.0", () => console.log(`CSI Membership API listening on ${port}`));
}
start().catch(error => { console.error("Startup failed:", error); process.exit(1); });
