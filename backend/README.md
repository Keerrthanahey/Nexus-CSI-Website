# CSI Membership API (Render)

Node.js + Express API for CSI VIT Chennai membership registration. PostgreSQL stores verified member accounts and profiles. Email verification codes are delivered through Resend.

## Endpoints

- `GET /health` — database-backed health check.
- `POST /api/auth/request-otp` — send a six-digit code to an official VIT email.
- `POST /api/auth/verify-otp` — verify a code and return a short-lived bearer token.
- `GET /api/profile` — get the signed-in member's profile.
- `POST /api/profile` — create or update the signed-in member's profile.

Only `@vitstudent.ac.in` and `@vit.ac.in` email addresses are accepted. OTPs are hashed before storage, expire after ten minutes, and have attempt and request limits. Profile endpoints require a signed JWT. Registration numbers and account emails are unique.

## Render deployment

The repository-root `render.yaml` defines a Render Web Service and managed PostgreSQL database. In Render, create a new Blueprint from this GitHub repository and apply the blueprint.

Set these secret values in the Render service environment:

- `RESEND_API_KEY` — Resend API key.
- `EMAIL_FROM` — sender identity on a domain verified in Resend, e.g. `CSI VIT Chennai <members@yourdomain.in>`.

The blueprint generates `JWT_SECRET` and `OTP_SECRET` and links `DATABASE_URL` to the managed database. Set the sender domain's DNS records in Resend before testing delivery. Do not commit secrets.

## Local development

1. Create a PostgreSQL database.
2. Copy `.env.example` to `.env` and fill in the values.
3. Run `npm install` and `npm start` from this directory.
4. Configure the frontend API URL as `http://localhost:10000`.

The schema is applied automatically when the server starts.
