import React, { Component, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Spline from "@splinetool/react-spline";
import Tilt from "react-parallax-tilt";
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Menu, X, Sparkles, ArrowRight, Instagram, Linkedin, Mail } from "lucide-react";
import "./styles.css";

const SPLINE_SCENE = "https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode";

const stats = [
  { value: 0, suffix: "+", label: "Members · update figure" },
  { value: 0, suffix: "+", label: "Events · update figure" },
  { value: 0, suffix: "+", label: "Workshops · update figure" },
  { value: 0, suffix: "", label: "Years · update figure" }
];

const departments = [
  ["01", "Technology", "Build what comes next. Explore emerging tools, engineer solutions and turn ambitious ideas into working prototypes.", "01 / ENGINEERING"],
  ["02", "Design", "Give ideas a visual language. Shape experiences through thoughtful interfaces, visual systems and creative direction.", "02 / CREATIVE"],
  ["03", "Research", "Stay curious, ask better questions and turn exploration into insight through experiments and collaborative learning.", "03 / DISCOVERY"],
  ["04", "Outreach", "Create meaningful connections with people, institutions and communities beyond the campus.", "04 / COMMUNITY"],
  ["05", "Operations", "Bring plans to life with considered logistics, reliable systems and a culture of getting things done.", "05 / EXECUTION"],
  ["06", "Media", "Capture the moments, tell the stories and build a distinct voice for everything the society creates.", "06 / STORYTELLING"]
];

class SplineBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() {}
  render() { return this.state.failed ? null : this.props.children; }
}

function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0, height = 0, raf = 0;
    let particles = [];
    const pointer = { x: -1000, y: -1000 };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height;
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(100, Math.floor(width * height / 10500));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
        r: Math.random() * 1.5 + .5
      }));
    };
    const move = e => { const r = canvas.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; };
    const leave = () => { pointer.x = -1000; pointer.y = -1000; };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        const dx = p.x - pointer.x, dy = p.y - pointer.y, dist = Math.hypot(dx, dy);
        if (dist < 125 && dist > 0) {
          const force = (125 - dist) / 125;
          p.vx += (dx / dist) * force * .8;
          p.vy += (dy / dist) * force * .8;
        }
        p.vx *= .985; p.vy *= .985;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(214,177,117,.72)"; ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 92) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(214,177,117,${(1 - d / 92) * .13})`; ctx.lineWidth = .6; ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerleave", leave); };
  }, []);
  return <canvas className="particle-canvas" ref={canvasRef} aria-hidden="true" />;
}

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: .65 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.round(latest));
  const display = useTransform(rounded, latest => String(latest).padStart(Number(value) < 10 ? 2 : 1, "0") + suffix);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, Number(value), { duration: 1.45, ease: [0.16, 1, 0.3, 1] });
    return controls.stop;
  }, [inView, value, count]);
  return <motion.span ref={ref}>{display}</motion.span>;
}

function GradientDivider({ tone = "light" }) {
  return <div className={`gradient-divider ${tone}`} aria-hidden="true"><span /></div>;
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [splineReady, setSplineReady] = useState(false);
  const [theme, setTheme] = useState("arcana");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={"site-shell theme-" + theme}>
      <div className="topline" />
      <header className={`glass-nav ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">V</span>
          <span className="brand-copy"><strong>THE COLLECTIVE</strong><small>Curiosity · Craft · Community</small></span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#story" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>What we do</a>
          <a href="#events" onClick={closeMenu}>Events</a>
          <a href="#domains" onClick={closeMenu}>Domains</a>
          <a href="#people" onClick={closeMenu}>Council</a>
        </nav>
        <button className="theme-switch" onClick={() => setTheme(v => v === "arcana" ? "victorian" : "arcana")} aria-label="Switch visual theme"><span className="theme-switch-icon">✧</span><span>{theme === "arcana" ? "VICTORIAN" : "ARCANA"}</span></button>
        <a className="nav-join" href="#join">Enter the circle <ArrowUpRight size={14} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <ParticleField />
          <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
          <div className="hero-grid">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, ease: [.2,.7,.2,1] }}>
              <div className="eyebrow"><span className="eyebrow-line" /> AN ENCHANTED WORLD OF IDEAS</div>
              <h1>Enter the<br /><em>Arcana.</em></h1>
              <p>A world shaped by imagination, discovery and the art of making extraordinary things together.</p>
              <div className="hero-actions"><a className="button button-gold" href="#story">Discover the story <ArrowUpRight size={15} /></a><a className="text-action" href="#domains">Explore the quests <ArrowDownRight size={15} /></a></div>
              <div className="hero-footnote"><span className="tiny-star">✳</span> A meeting of Victorian elegance and celestial mystery.</div>
            </motion.div>
            <motion.div className="spline-stage" initial={{ opacity: 0, scale: .88, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.15, delay: .12, ease: [.2,.7,.2,1] }}>
              <div className="orb-ring ring-a" /><div className="orb-ring ring-b" />
              <div className="spline-fallback"><div className="fallback-orb"><span>✳</span></div></div>
              <SplineBoundary><Spline scene={SPLINE_SCENE} onLoad={() => setSplineReady(true)} /></SplineBoundary>
              <div className="scene-caption"><span className={splineReady ? "live-dot live" : "live-dot"} /> THE CELESTIAL RELIC / 001</div>
            </motion.div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>EST. IN WONDER · VOL. I</span></div>
        </section>

        <GradientDivider tone="dark" />

        <section className="story-section section-pad" id="story">
          <div className="section-shell story-layout">
            <motion.div className="story-visual" initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .75 }}>
              <div className="story-image"><div className="image-frame" /><span className="image-index">FIG. 01 — THE COLLECTIVE</span></div>
              <div className="story-stamp"><Sparkles size={18} /><span>Curiosity<br />in motion</span></div>
            </motion.div>
            <motion.div className="story-content" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
              <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> 01 / OUR STORY</div>
              <h2>A legacy of learning.<br /><em>A future of making.</em></h2>
              <p className="lead">A student-led community for people who are curious about computing, technology and the possibilities they can create.</p>
              <p className="body-copy">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo sed neque dignissim consequat. A place for curious minds to explore ideas, develop skills and create meaningful work together. Replace this placeholder with your own story and purpose.</p>
              <a className="underlined-link" href="#domains">A little more about us <ArrowUpRight size={15} /></a>
            </motion.div>
          </div>
        </section>

        <section className="what-section section-pad" id="work">
          <div className="section-shell">
            <div className="section-heading-row"><div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> 02 / WHAT WE DO</div><h2>Learn together.<br /><em>Make an impact.</em></h2></div><p>From fast-paced builds to focused learning sessions, every initiative is an invitation to try something new.</p></div>
            <div className="what-grid">
              {[["01","Hackathons","Bring a team, solve a challenge and turn a bold idea into a working prototype.","⌘"],["02","Workshops","Build practical skills through guided sessions, demos and hands-on learning.","✳"],["03","Competitions","Challenge yourself, test your knowledge and learn through friendly competition.","◇"],["04","Community","Find mentors, collaborators and peers who make learning a shared experience.","↗"]].map((item,i)=><motion.article className="what-card" key={item[0]} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><span className="what-number">{item[0]} / INITIATIVE</span><span className="what-icon">{item[3]}</span><h3>{item[1]}</h3><p>{item[2]}</p><a href="#events">Discover more <ArrowUpRight size={14}/></a></motion.article>)}
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stats-shell">
            <div className="stats-heading"><span className="eyebrow"><span className="eyebrow-line" /> A COMMUNITY IN MOTION</span><p>Small beginnings.<br /><em>Meaningful momentum.</em></p></div>
            <div className="stats-grid">{stats.map((stat, i) => <motion.div className="stat" key={stat.label} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .7 }} transition={{ delay: i * .1, duration: .55 }}><div className="stat-number"><Counter value={stat.value} suffix={stat.suffix} /></div><div className="stat-label">{stat.label}</div></motion.div>)}</div>
          </div>
          <p className="stats-note">Impact counters are placeholders — replace them with verified chapter figures before publishing.</p>
        </section>

        <GradientDivider tone="light" />

        <section className="community-section section-pad" id="community">
          <div className="section-shell">
            <div className="section-heading-row"><div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> 02 / THE GALLERY</div><h2>Fragments of<br /><em>another world.</em></h2></div><p>Explore the places, people and moments that give this world its character.</p></div>
            <div className="community-gallery">
              <div className="community-photo photo-one"><span>01 / LEARN</span></div>
              <div className="community-photo photo-two"><span>02 / BUILD</span></div>
              <div className="community-photo photo-three"><span>03 / CONNECT</span></div>
            </div>
          </div>
        </section>

        <GradientDivider tone="light" />

        <section className="events-section section-pad" id="events">
          <div className="section-shell">
            <div className="section-heading-row"><div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> 03 / THE QUEST LOG</div><h2>Schedule of <em>quests.</em></h2></div><p>A calendar of gatherings, discoveries and experiences. Replace the sample dates with your confirmed schedule.</p></div>
            <div className="event-grid">
              {[["01","MONTH · DAY, 20XX","The Founders' Lecture","A flagship talk bringing fresh perspectives and ambitious ideas into one room."],["02","MONTH · DAY, 20XX","Workshop & Atelier","A hands-on session to experiment, learn a new skill and make something together."],["03","MONTH · DAY, 20XX","Annual Assembly","A celebration of the work, people and stories that shaped the year."]].map((event,i)=><motion.article className="event-card" key={event[0]} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}><div className="event-top"><span>{event[0]}</span><ArrowUpRight size={17}/></div><small>{event[1]}</small><h3>{event[2]}</h3><p>{event[3]}</p></motion.article>)}
            </div>
          </div>
        </section>

        <GradientDivider tone="light" />

        <section className="feature-section section-pad">
          <div className="section-shell feature-layout">
            <div className="feature-visual"><div className="feature-emblem">V<span>✳</span></div><span className="feature-label">THE CHAPTER EXPERIENCE / 001</span></div>
            <div className="feature-copy"><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> A SPACE TO EXPLORE</div><h2>One chapter.<br /><em>Many possibilities.</em></h2><p>Discover opportunities to learn, participate and contribute. From your first workshop to your next big build, there is always something new to explore.</p><a className="underlined-link" href="#join">Find your place in the collective <ArrowUpRight size={15}/></a></div>
          </div>
        </section>

        <section className="domains-section section-pad" id="domains">
          <div className="section-shell">
            <div className="section-heading-row"><div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> 04 / THE REALMS</div><h2>Choose your<br /><em>discipline.</em></h2></div><p>Explore the different realms of this collective. Each discipline brings its own craft, perspective and possibilities.</p></div>
            <div className="domain-grid">{departments.map((d,i)=><Tilt key={d[0]} tiltMaxAngleX={7} tiltMaxAngleY={7} perspective={950} scale={1.025} transitionSpeed={650} glareEnable glareMaxOpacity={.13} glareColor="#d6b175" glarePosition="all" className="tilt-wrap"><motion.article className="domain-card" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }}><div className="domain-meta"><span>{d[0]}</span><span>{d[3]}</span></div><div className="domain-symbol">{["⌘","✳","⌕","↗","◇","◌"][i]}</div><h3>{d[1]}</h3><p>{d[2]}</p><div className="domain-bottom"><span>EXPLORE DOMAIN</span><ArrowUpRight size={16}/></div></motion.article></Tilt>)}</div>
          </div>
        </section>

        <section className="quote-section"><div className="quote-orbit" /><motion.div className="quote-inner" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><span className="quote-mark">“</span><blockquote>Great things are done by a series of small things brought together.</blockquote><span className="quote-credit">A NOTE ON THE SPIRIT OF COLLABORATION</span></motion.div></section>

        <GradientDivider tone="dark" />

        <section className="advisors-section section-pad">
          <div className="section-shell advisor-layout"><div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> 06 / GUIDANCE & MENTORSHIP</div><h2>Great ideas grow<br />with <em>guidance.</em></h2><p>Introduce your faculty advisors and mentors here. Add their approved names, designations and portraits before the site goes public.</p></div><div className="advisor-placeholder"><span>FACULTY ADVISOR</span><strong>Name &amp; Designation</strong><small>Portrait placeholder · replace with approved image</small></div></div>
        </section>

        <section className="people-section section-pad" id="people">
          <div className="section-shell">
            <div className="section-heading-row"><div><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> 07 / THE PEOPLE</div><h2>Good work begins<br />with <em>good people.</em></h2></div><p>Meet the people who help shape the society. Replace the portrait and role placeholders with approved committee details.</p></div>
            <div className="people-grid">{[["PRESIDENT / CHAIRPERSON","Member Name","01"],["SECRETARY","Member Name","02"],["TECHNICAL LEAD","Member Name","03"]].map((p,i)=><motion.article className="person-card" key={p[2]} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*.1 }}><div className={`person-image person-${i+1}`}><span>PORTRAIT / 0{p[2]}</span></div><div className="person-info"><div><h3>{p[1]}</h3><p>{p[0]}</p></div><ArrowUpRight size={18}/></div></motion.article>)}</div>
          </div>
        </section>

        <section className="join-section" id="join">
          <div className="join-glow" /><div className="join-content"><div className="eyebrow"><span className="eyebrow-line" /> 05 / JOIN THE CIRCLE</div><h2>Bring your curiosity.<br /><em>Find your people.</em></h2><p>Have an idea, a skill to share or simply the curiosity to begin? There is room for you here.</p><a className="button button-gold" href="mailto:club@example.com">Start a conversation <ArrowUpRight size={15}/></a></div>
          <div className="join-orbit orbit-one"/><div className="join-orbit orbit-two"/>
        </section>
      </main>

      <GradientDivider tone="dark" />
      <footer className="footer">
        <div className="footer-main"><a className="brand" href="#home"><span className="brand-mark">V</span><span className="brand-copy"><strong>THE COLLECTIVE</strong><small>Curiosity · Craft · Community</small></span></a><div className="footer-links"><a href="#story">Our story</a><a href="#events">Events</a><a href="#domains">Departments</a><a href="#people">Committee</a></div><div className="social-links"><a href="mailto:club@example.com" aria-label="Email"><Mail size={17}/></a><a href="#" aria-label="Instagram"><Instagram size={17}/></a><a href="#" aria-label="LinkedIn"><Linkedin size={17}/></a></div></div>
        <div className="footer-bottom"><span>© 20XX THE COLLECTIVE. CONCEPT PROTOTYPE.</span><span>AN IDEA IS ONLY THE BEGINNING.</span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
