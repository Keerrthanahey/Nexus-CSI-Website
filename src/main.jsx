import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Terminal, Folder, CalendarDays, Code2, Users, Layers3, Mail, Search,
  Wifi, Battery, Command, X, Minus, Maximize2, ArrowUpRight, Github,
  Monitor, Grid3X3, ChevronRight, Cpu, Sparkles, Globe2, FileText, Settings2,
  GraduationCap, Network, Lightbulb, Trophy, BookOpen, BriefcaseBusiness, Image, Bot, Bookmark, Filter,
  ExternalLink, Rocket, ShieldCheck, Palette, Megaphone, Instagram, Linkedin
} from "lucide-react";
import "./styles.css";

const apps = [
  { id: "about", name: "About CSI", short: "ABOUT.EXE", icon: Cpu, color: "cyan", hint: "Who we are" },
  { id: "domains", name: "Domains", short: "DOMAINS", icon: Layers3, color: "violet", hint: "Explore technology" },
  { id: "projects", name: "Projects", short: "PROJECTS", icon: Code2, color: "blue", hint: "Ideas in action" },
  { id: "events", name: "Events", short: "EVENT_LOG", icon: CalendarDays, color: "pink", hint: "Talks, workshops and hackathons" },
  { id: "departments", name: "Teams", short: "DIVISIONS", icon: Network, color: "green", hint: "Find your people" },
  { id: "team", name: "Our People", short: "THE CREW", icon: Users, color: "orange", hint: "The people behind CSI" },
  { id: "join", name: "Join CSI", short: "MEMBERSHIP", icon: GraduationCap, color: "yellow", hint: "Get involved" },
  { id: "contact", name: "Contact", short: "CONNECT", icon: Mail, color: "cyan", hint: "Reach the chapter" },
  { id: "terminal", name: "Terminal", short: "TERMINAL", icon: Terminal, color: "terminal", hint: "Explore by command" },
  { id: "files", name: "Resources", short: "RESOURCES", icon: Folder, color: "yellow", hint: "Search guides and learning material" },
  { id: "journey", name: "Journey", short: "TIMELINE", icon: Rocket, color: "violet", hint: "Chapter milestones and moments" },
  { id: "gallery", name: "Gallery", short: "GALLERY", icon: Image, color: "pink", hint: "Chapter moments and highlights" },
  { id: "nova", name: "Nova", short: "CSI NOVA", icon: Bot, color: "blue", hint: "Ask about CSI VIT Chennai" }
];

const iconSources = {
  about: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/Finder.png",
  domains: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/Domains.jpg",
  events: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/Calendar.png",
  projects: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/VSCode.svg",
  team: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/Notion.png",
  contact: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/Mail.png",
  terminal: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/Terminal.png",
  launchpad: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/launchpad.png",
  csi: "https://raw.githubusercontent.com/CSI-VITC/CSI-site/main/public/icons/CSI.png"
};

const modules = {
  about: {
    eyebrow: "CSI / 01 — WHO WE ARE",
    title: "Technology moves forward when people move together.",
    description: "The Computer Society of India (CSI) is a not-for-profit professional society that brings together people working across computing, information technology, education and research. The CSI VIT Chennai student chapter creates a campus space to learn, build, collaborate and connect with the wider technology community.",
    metric: "1965",
    metricLabel: "CSI ESTABLISHED",
    cards: [
      { icon: Globe2, title: "A national community", text: "CSI was registered on 6 March 1965. It works to advance the theory and practice of computer science, engineering and information technology in India." },
      { icon: Lightbulb, title: "Craft over credentials", text: "What you build matters. The chapter encourages practical learning, experimentation and creating work you can demonstrate." },
      { icon: Network, title: "Open by default", text: "Knowledge shared is knowledge multiplied. Learn with peers, exchange ideas and contribute to a collaborative community." },
      { icon: Rocket, title: "Ship early, learn fast", text: "Make progress through prototypes, projects, hackathons and open-source contributions instead of waiting for perfection." },
      { icon: Layers3, title: "Five national divisions", text: "CSI’s technical structure spans Systems, Software, Applications, Communications, and Education & Research." },
      { icon: GraduationCap, title: "Student development", text: "Student branches create opportunities for technical talks, seminars, conferences, training programmes, programming contests and practical learning." },
      { icon: Users, title: "Community snapshot", text: "The CSI-site reference presents a chapter snapshot of 150+ members, 40+ events, 25+ projects and 6 years strong. Confirm the latest figures before treating them as current." }
    ],
    tags: ["Computer Science", "Technology", "Research", "Community"]
  },
  domains: {
    eyebrow: "DISCOVERY / 02 — TECHNOLOGY DOMAINS",
    title: "One community. Many directions.",
    description: "Explore the areas shaping today's technology landscape. Join a learning track, collaborate across disciplines and turn an interest into something you can demonstrate.",
    metric: "06",
    metricLabel: "LEARNING AREAS",
    cards: [
      { icon: Code2, title: "Software & Web", text: "Programming, full-stack development, app engineering, open-source and software design." },
      { icon: Cpu, title: "AI & Data Science", text: "Machine learning, generative AI, data analytics, computer vision and intelligent systems." },
      { icon: ShieldCheck, title: "Cybersecurity", text: "Security fundamentals, ethical hacking, digital forensics, privacy and secure development." },
      { icon: Network, title: "Cloud & Networks", text: "Cloud platforms, distributed systems, networking, DevOps and scalable infrastructure." },
      { icon: Rocket, title: "Emerging Tech", text: "Internet of Things, blockchain, robotics, AR/VR and new computing paradigms." },
      { icon: Palette, title: "Design & Product", text: "UI/UX, creative technology, product thinking, prototyping and human-centred design." }
    ],
    tags: ["Build", "Experiment", "Research", "Collaborate"]
  },
  projects: {
    eyebrow: "SHOWCASE / 03 — PROJECT ARCHIVE",
    title: "From a first sketch to a working prototype.",
    description: "A space to spotlight student-built software, research experiments, open-source contributions and collaborative prototypes. Project submissions and featured work can be added here as the chapter archive grows.",
    metric: "BUILD",
    metricLabel: "IDEAS INTO ACTION",
    cards: [
      { icon: Code2, title: "Student builds", text: "Web apps, mobile tools, automation, developer utilities and projects built by the community." },
      { icon: BookOpen, title: "Research & exploration", text: "Experiments, technical papers, proof-of-concepts and explorations of emerging technologies." },
      { icon: Github, title: "Open source", text: "Collaborate in public, contribute to shared repositories and learn the craft of building with others." }
    ],
    tags: ["Project submissions", "Open source", "Research", "Prototypes"]
  },
  events: {
    eyebrow: "LIVE FEED / 04 — EVENTS",
    title: "Make room for the next big idea.",
    description: "CSI brings the campus community together through technical events, workshops, expert sessions, competitions and collaborative build experiences.",
    metric: "24H",
    metricLabel: "ORIGIN HACKATHON",
    cards: [
      { icon: Trophy, title: "CSI ORIGIN ’26", text: "CSI VIT Chennai's flagship national 24-hour hackathon, held on 28–29 August 2026 as part of TechnoVIT. The 2026 edition reported 3,500+ registrations, 97 teams attending on-site, 15 finalist teams and two winning teams.", link: "https://origin.csivitc.online/", linkLabel: "Explore ORIGIN" },
      { icon: Sparkles, title: "CSI Genesis ’26", text: "A chapter event featured on the CSI-site reference. Visit the event experience for its details and updates.", link: "https://genesis.csivitc.com", linkLabel: "Explore Genesis" },
      { icon: Lightbulb, title: "Workshops & masterclasses", text: "Hands-on sessions designed to make complex tools and technologies easier to explore through guided practice." },
      { icon: Users, title: "Talks & community events", text: "Meet practitioners, hear different perspectives, exchange ideas and grow your network." },
      { icon: Code2, title: "Challenges & hackathons", text: "Team up, solve real-world problems, prototype quickly and take your ideas from concept to demo." }
    ],
    tags: ["Hackathons", "Workshops", "Tech talks", "Competitions"]
  },
  departments: {
    eyebrow: "COLLECTIVE / 05 — GET INVOLVED",
    title: "Different strengths. One shared mission.",
    description: "Explore the four departments listed on the CSI-site reference—Management, Technical, Design, and Social & Content—along with their published lead names. Confirm the current committee roster before using these as live office-bearer details.",
    metric: "TEAM",
    metricLabel: "MAKE IT HAPPEN",
    cards: [
      { icon: BriefcaseBusiness, title: "Management", text: "Department leads listed on the CSI-site reference: Sudeep & Suyash. Planning, coordination and chapter operations." },
      { icon: Code2, title: "Technical", text: "Department leads listed on the CSI-site reference: Yeswanth & Syed. Technical initiatives, projects and hands-on learning." },
      { icon: Palette, title: "Design", text: "Department lead listed on the CSI-site reference: Janet. Visual identity, posters, creatives and digital experiences." },
      { icon: Megaphone, title: "Social & Content", text: "Department lead listed on the CSI-site reference: Nityasri. Community storytelling, social media and outreach." }
    ],
    tags: ["Technical", "Events", "Design", "Outreach"]
  },
  team: {
    eyebrow: "PEOPLE / 06 — THE COMMUNITY",
    title: "The people are the real interface.",
    description: "Meet the people and leadership roles surfaced in the CSI-site reference. The published reference currently highlights Tech Lead Yeswanth Ram; add or update the full office-bearer roster when the chapter confirms it.",
    metric: "CSI",
    metricLabel: "VIT CHENNAI",
    cards: [
      { icon: Users, title: "Yeswanth Ram", text: "Tech Lead — the CSI-site reference lists Yeswanth Ram in the technical leadership team.", link: "https://www.linkedin.com/in/yeswanth-ram-jp/", linkLabel: "View LinkedIn" },
      { icon: GraduationCap, title: "Student leadership", text: "Student leaders coordinate chapter initiatives, build teams and create opportunities for peers." },
      { icon: BookOpen, title: "Faculty & mentors", text: "Faculty guidance and industry perspectives help students learn with direction and context." },
      { icon: Users, title: "Members & volunteers", text: "The community that brings ideas to life—by participating, volunteering, building and sharing." }
    ],
    tags: ["Student leaders", "Faculty mentors", "Members", "Volunteers"]
  },
  join: {
    eyebrow: "ACCESS / 07 — JOIN THE COMMUNITY",
    title: "Your next opportunity starts with showing up.",
    description: "Take part in CSI activities, learn alongside peers, contribute to projects and meet people who are curious about technology. Follow the chapter's official channels for membership and volunteer announcements.",
    metric: "JOIN",
    metricLabel: "THE COMMUNITY",
    cards: [
      { icon: CalendarDays, title: "Attend an event", text: "Start with a workshop, talk, competition or hackathon. Bring questions and meet the community." },
      { icon: Code2, title: "Build with others", text: "Find collaborators, contribute to projects and learn by making something together." },
      { icon: Megaphone, title: "Volunteer", text: "Help organise events, create content, support outreach or contribute your technical skills." }
    ],
    tags: ["Participate", "Volunteer", "Collaborate", "Grow"]
  },
  files: {
    eyebrow: "DIRECTORY / 08 — RESOURCES",
    title: "Useful links, one launch point.",
    description: "Explore the chapter's reference links and official CSI resources. Event information and chapter announcements should always be checked against the official channels.",
    metric: "LINKS",
    metricLabel: "QUICK ACCESS",
    cards: [
      { icon: Globe2, title: "CSI India", text: "Learn about the national professional society, its purpose, history and activities.", link: "https://www.csi-india.org/about", linkLabel: "Visit CSI India" },
      { icon: Github, title: "CSI VITC source", text: "Explore the chapter's official source repository.", link: "https://github.com/CSI-VITC/CSI-site", linkLabel: "Open CSI source" },
      { icon: Github, title: "CSI VITC website — this project", text: "Explore the website repository, implementation and updates.", link: "https://github.com/Keerrthanahey/Nexus-CSI-Website", linkLabel: "View website repository" },
      { icon: Instagram, title: "Instagram", text: "Follow CSI VIT Chennai for chapter updates, events and announcements.", link: "https://www.instagram.com/csi.vitc/", linkLabel: "Follow @csi.vitc" },
      { icon: Trophy, title: "CSI ORIGIN ’26", text: "Visit the official event experience for the chapter's national hackathon.", link: "https://origin.csivitc.online/", linkLabel: "Open event site" }
    ],
    tags: ["Official links", "Event archive", "Documentation"]
  }
};

function CommunityPanel({ onOpen }) {
  const [activeTab, setActiveTab] = useState("discover");
  const tabs = [
    { id: "discover", label: "DISCOVER", title: "Find your next direction", text: "Explore communities, technical tracks and opportunities to get involved.", links: [{ id: "about", label: "About CSI", icon: Cpu }, { id: "domains", label: "Tech domains", icon: Layers3 }, { id: "team", label: "Meet the community", icon: Users }] },
    { id: "events", label: "EVENTS", title: "Ideas become experiences", text: "Join workshops, technical sessions, challenges and hackathons.", links: [{ id: "events", label: "Explore events", icon: CalendarDays }, { id: "join", label: "Get involved", icon: GraduationCap }] },
    { id: "build", label: "BUILD", title: "Make something real", text: "Collaborate on projects, learn in public and contribute to open source.", links: [{ id: "projects", label: "Project showcase", icon: Code2 }, { id: "files", label: "Resources & GitHub", icon: Github }] }
  ];
  const current = tabs.find(tab => tab.id === activeTab);
  return <aside className="community-panel">
    <div className="community-panel-top"><span className="module-eyebrow">CSI VITC / COMMUNITY HUB</span><span className="hub-live"><i/> OPEN</span></div>
    <div className="hub-tabs" role="tablist" aria-label="Explore CSI">
      {tabs.map(tab => <button key={tab.id} role="tab" aria-selected={activeTab === tab.id} className={activeTab === tab.id ? "selected" : ""} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>)}
    </div>
    <div className="hub-feature">
      <span className="hub-index">0{tabs.findIndex(tab => tab.id === activeTab) + 1} / 03</span>
      <h2><TypewriterText text={current.title} speed={30}/></h2><p><TypewriterText text={current.text} speed={11} delay={450}/></p>
      <div className="hub-links">{current.links.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => onOpen(item.id)}><Icon size={16}/><span>{item.label}</span><ArrowUpRight size={13}/></button>; })}</div>
    </div>
    <div className="hub-footer"><span>LEARN / BUILD / CONNECT</span><a href="https://www.instagram.com/csi.vitc/" target="_blank" rel="noreferrer"><Instagram size={14}/> @CSI.VITC</a></div>
  </aside>;
}


function TypewriterText({ text, highlight, speed = 24, delay = 180, className = "" }) {
  const fullText = String(text || "");
  const [shown, setShown] = useState("");
  useEffect(() => {
    setShown("");
    let index = 0;
    let timer;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        index += 1;
        setShown(fullText.slice(0, index));
        if (index >= fullText.length) window.clearInterval(timer);
      }, speed);
    }, delay);
    return () => { window.clearTimeout(start); if (timer) window.clearInterval(timer); };
  }, [fullText, speed, delay]);
  return <span className={"typing-text " + className} aria-label={fullText}>
    <span aria-hidden="true">{shown}</span>{highlight && shown.length === fullText.length ? <> <em>{highlight}</em></> : null}
    {shown.length < fullText.length && <i className="typing-caret" aria-hidden="true"/>}
  </span>;
}

function CardGrid({ cards }) {
  return <div className="info-grid">{cards.map((card, index) => {
    const Icon = card.icon;
    return <motion.article className="info-card" key={card.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }}>
      <span className="info-icon"><Icon size={17}/></span>
      <h3><TypewriterText text={card.title} speed={20} delay={220 + index * 90}/></h3><p><TypewriterText text={card.text} speed={9} delay={360 + index * 90}/></p>
      {card.link && <a className="card-link" href={card.link} target="_blank" rel="noreferrer">{card.linkLabel || "Explore"} <ArrowUpRight size={13}/></a>}
    </motion.article>;
  })}</div>;
}


function JourneyContent() {
  const milestones = [
    {year:"1965",title:"CSI established",text:"The Computer Society of India was registered on 6 March 1965, creating a national professional community for computing and information technology."},
    {year:"VIT CHENNAI",title:"Student chapter",text:"The CSI VIT Chennai student chapter brings students together through technical learning, events, projects and peer collaboration."},
    {year:"2026",title:"CSI ORIGIN ’26",text:"The chapter’s flagship national 24-hour hackathon was held on 28–29 August 2026 as part of TechnoVIT."}
  ];
  return <div className="module-content journey-content"><div className="module-eyebrow">CHAPTER HISTORY / MILESTONES</div><h2 className="special-heading"><TypewriterText text="A timeline of" highlight="learning together." speed={30}/></h2><p className="special-intro"><TypewriterText text="A growing record of the community, its programmes and the moments that bring CSI VIT Chennai together." speed={11} delay={650}/></p><div className="journey-list">{milestones.map((m,i)=><article className="journey-item" key={m.year}><span className="journey-dot">{String(i+1).padStart(2,"0")}</span><div><span className="journey-year">{m.year}</span><h3><TypewriterText text={m.title} speed={28} delay={250 + i * 120}/></h3><p><TypewriterText text={m.text} speed={10} delay={430 + i * 120}/></p></div></article>)}</div><p className="content-note">More chapter milestones can be added as dates and event records are confirmed.</p></div>;
}

function GalleryContent() {
  const [filter,setFilter]=useState("All");
  const categories=["All","Events","Workshops","Hackathons","Technical","Team"];
  const items=[
    {type:"Workshops",title:"Hands-on workshops",desc:"Learning sessions, demonstrations and guided practice.",mark:"01",tone:"gallery-cyan"},
    {type:"Hackathons",title:"Hackathons & challenges",desc:"Teamwork, problem-solving and prototype showcases.",mark:"02",tone:"gallery-violet"},
    {type:"Technical",title:"Technical sessions",desc:"Talks, tool walkthroughs and emerging technology.",mark:"03",tone:"gallery-blue"},
    {type:"Team",title:"People behind the chapter",desc:"Organising teams, volunteers and community moments.",mark:"04",tone:"gallery-pink"},
    {type:"Events",title:"Chapter events",desc:"Highlights from CSI VIT Chennai activities.",mark:"05",tone:"gallery-purple"},
    {type:"Technical",title:"Projects & demos",desc:"Student ideas, experiments and technical showcases.",mark:"06",tone:"gallery-green"}
  ];
  const shown=filter==="All"?items:items.filter(x=>x.type===filter);
  return <div className="module-content gallery-content"><div className="module-eyebrow">CSI VITC / MOMENTS ARCHIVE</div><h2 className="special-heading"><TypewriterText text="Chapter" highlight="Gallery." speed={34}/></h2><p className="special-intro"><TypewriterText text="Workshops, hackathons, team moments and technical milestones from CSI VIT Chennai." speed={12} delay={620}/></p><div className="gallery-filters">{categories.map(c=><button key={c} className={filter===c?"active":""} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="gallery-grid">{shown.map(item=><article className="gallery-card" key={item.mark}><div className={"gallery-art "+item.tone}><span>CSI / VITC</span><strong>{item.mark}</strong><i/></div><div className="gallery-card-copy"><small>{item.type.toUpperCase()}</small><h3><TypewriterText text={item.title} speed={28} delay={250}/></h3><p><TypewriterText text={item.desc} speed={11} delay={430}/></p></div></article>)}</div><p className="content-note">These are gallery categories and visual placeholders. Replace them with approved CSI VIT Chennai event photographs when available.</p></div>;
}

function NovaContent({onOpen}) {
  const [question,setQuestion]=useState(""); const [answer,setAnswer]=useState("");
  const ask=()=>{const q=question.toLowerCase();let a="I can help you explore CSI VIT Chennai. Try asking about the chapter, domains, events, projects, resources or how to get involved.";if(q.includes("origin")||q.includes("hackathon"))a="CSI ORIGIN ’26 was the chapter’s flagship national 24-hour hackathon, held on 28–29 August 2026 as part of TechnoVIT. Open the Events app for details.";else if(q.includes("domain")||q.includes("track"))a="Explore Software & Web, AI & Data Science, Cybersecurity, Cloud & Networks, Emerging Tech, and Design & Product in the Domains app.";else if(q.includes("join")||q.includes("member")||q.includes("volunteer"))a="Start by attending a CSI event, contributing to a project or volunteering in technical, events, design and outreach activities. Open Join CSI for ways to participate.";else if(q.includes("contact")||q.includes("email"))a="Reach the chapter at csi.vitc@gmail.com or follow @csi.vitc on Instagram.";else if(q.includes("resource")||q.includes("learn"))a="Open Resources for starter guides, learning roadmaps, event preparation and useful chapter links.";else if(q.includes("about")||q.includes("csi"))a="CSI is a not-for-profit professional society registered on 6 March 1965. The VIT Chennai student chapter creates opportunities for technical learning, collaboration and community.";setAnswer(a);};
  return <div className="module-content nova-content"><div className="module-eyebrow">CSI NOVA / CHAPTER GUIDE</div><div className="nova-orb"><Bot size={30}/></div><h2 className="special-heading"><TypewriterText text="Hey, I’m" highlight="Nova." speed={38}/></h2><p className="special-intro"><TypewriterText text="Your guide to CSI VIT Chennai. Ask about chapter activities, technology domains, events or getting involved." speed={12} delay={650}/></p><div className="nova-suggestions">{["What is CSI?","Tell me about ORIGIN","What domains can I explore?","How can I volunteer?"].map(q=><button key={q} onClick={()=>{setQuestion(q);setAnswer("");}}>{q}<ArrowUpRight size={13}/></button>)}</div><form className="nova-form" onSubmit={e=>{e.preventDefault();ask();}}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask Nova about CSI…" aria-label="Ask Nova"/><button type="submit" disabled={!question.trim()}>ASK <ArrowUpRight size={14}/></button></form>{answer&&<div className="nova-answer"><span>NOVA / RESPONSE</span><p>{answer}</p><button onClick={()=>onOpen(answer.includes("Events")?"events":answer.includes("Domains")?"domains":answer.includes("Resources")?"files":"join")}>OPEN RELATED SECTION <ChevronRight size={13}/></button></div>}<p className="content-note">Nova uses the chapter information published on this website; it is a local guide, not a live AI service.</p></div>;
}

function ResourceHub() {
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("All"); const [saved,setSaved]=useState([]);
  const resources=[
    {cat:"Getting Started",title:"CSI Nova AI Guide",desc:"Ask about chapter events, domains, registration and learning paths.",url:"#nova"},
    {cat:"Web",title:"Web Development Roadmap",desc:"HTML, CSS, React and modern frontend fundamentals.",url:"https://developer.mozilla.org/en-US/docs/Learn"},
    {cat:"Programming",title:"Python for Beginners",desc:"Core syntax and problem-solving foundations.",url:"https://docs.python.org/3/tutorial/"},
    {cat:"AI/ML",title:"AI & ML Starter Path",desc:"Concepts and tools for getting started with machine learning.",url:"https://developers.google.com/machine-learning"},
    {cat:"Events",title:"Hackathon Preparation",desc:"Team formation, Git workflow and demo preparation.",url:"https://docs.github.com/en/get-started"},
    {cat:"CP",title:"Competitive Programming",desc:"Practice problems and programming contest preparation.",url:"https://cp-algorithms.com/"},
    {cat:"Cybersecurity",title:"Cybersecurity Fundamentals",desc:"Start with networking, web security and defensive basics.",url:"https://owasp.org/www-project-top-ten/"},
    {cat:"Mobile",title:"App Development Track",desc:"Explore mobile application development foundations.",url:"https://developer.android.com/guide"},
    {cat:"Interview",title:"Interview Preparation",desc:"Data structures, algorithms and technical interview practice.",url:"https://leetcode.com/"},
    {cat:"Chapter",title:"CSI India",desc:"The national society, its history, divisions and activities.",url:"https://www.csi-india.org/"}
  ];
  const cats=["All",...new Set(resources.map(r=>r.cat))]; const shown=resources.filter(r=>(category==="All"||r.cat===category)&&(`${r.title} ${r.desc} ${r.cat}`).toLowerCase().includes(query.toLowerCase()));
  return <div className="module-content resource-content"><div className="module-eyebrow">LEARNING & TOOLS / RESOURCE DIRECTORY</div><h2 className="special-heading"><TypewriterText text="Chapter" highlight="Resource Hub." speed={34}/></h2><p className="special-intro"><TypewriterText text="Curated roadmaps, workshop preparation and useful learning material — searchable by topic." speed={12} delay={620}/></p><div className="resource-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search resources, domains, topics…"/></div><div className="resource-filters">{cats.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="resource-grid">{shown.map(r=><article className="resource-card" key={r.title}><small>{r.cat.toUpperCase()}</small><h3>{r.title}</h3><p>{r.desc}</p><div><a href={r.url} target={r.url.startsWith("http")?"_blank":undefined} rel={r.url.startsWith("http")?"noreferrer":undefined}>{r.url==="#nova"?"ASK NOVA":"OPEN RESOURCE"} <ArrowUpRight size={12}/></a><button className={saved.includes(r.title)?"saved":""} onClick={()=>setSaved(old=>old.includes(r.title)?old.filter(x=>x!==r.title):[...old,r.title])}><Bookmark size={12}/>{saved.includes(r.title)?"SAVED":"SAVE"}</button></div></article>)}</div><p className="resource-count">{shown.length} resources · {saved.length} saved in this session</p></div>;
}

function JoinPortal() {
  const API = import.meta.env.VITE_API_URL || "https://csi-membership-api.onrender.com";
  const [step, setStep] = useState("access");
  const [mode, setMode] = useState("signup");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [token, setToken] = useState(() => sessionStorage.getItem("csi_member_token") || "");
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ full_name: "", registration_number: "", branch: "", study_year: "", interests: [] });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const interests = ["AI & Data", "Web Development", "Cybersecurity", "Cloud & Networks", "Design", "Open Source"];

  const request = async (path, options = {}) => {
    const response = await fetch(API + path, {
      ...options,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
    return data;
  };

  useEffect(() => {
    if (!token) return;
    let active = true;
    request("/api/profile").then(data => {
      if (!active) return;
      if (data.profile) { setProfile(data.profile); setStep("member"); }
      else setStep("profile");
    }).catch(() => {
      sessionStorage.removeItem("csi_member_token");
      if (active) { setToken(""); setStep("access"); }
    });
    return () => { active = false; };
  }, []);

  const flash = (text, isError = false) => { setMessage(text); setError(isError); };
  const submitEmail = async event => {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const data = await request("/api/auth/request-otp", { method: "POST", body: JSON.stringify({ email }) });
      setStep("code"); flash(data.message || "Verification code sent. Check your VIT inbox.");
    } catch (err) { flash(err.message, true); }
    finally { setBusy(false); }
  };
  const verifyEmail = async event => {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const data = await request("/api/auth/verify-otp", { method: "POST", body: JSON.stringify({ email, code }) });
      sessionStorage.setItem("csi_member_token", data.token);
      setToken(data.token);
      if (data.profile) { setProfile(data.profile); setStep("member"); }
      else setStep("profile");
      flash(data.profile ? "Welcome back. Your member account is ready." : "Email verified. Complete your member profile.");
    } catch (err) { flash(err.message, true); }
    finally { setBusy(false); }
  };
  const saveProfile = async event => {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const data = await request("/api/profile", { method: "POST", body: JSON.stringify(form) });
      setProfile(data.profile); setStep("member"); flash("Your CSI member profile has been saved.");
    } catch (err) { flash(err.message, true); }
    finally { setBusy(false); }
  };
  const signOut = () => {
    sessionStorage.removeItem("csi_member_token"); setToken(""); setProfile(null); setCode(""); setStep("access"); flash("You have been signed out.");
  };
  const editProfile = () => {
    setForm({ full_name: profile?.full_name || "", registration_number: profile?.registration_number || "", branch: profile?.branch || "", study_year: profile?.study_year || "", interests: profile?.interests || [] });
    setStep("profile");
  };
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  return <div className="join-portal join-live-portal">
    <div className="join-live-toolbar">
      <div><span className="module-eyebrow">CSI VIT CHENNAI / MEMBER ACCESS</span><p>Verified student registration, returning member login and saved profiles.</p></div>
      <span className="join-api-status"><i/> RENDER MEMBERSHIP API</span>
    </div>
    <div className="join-portal-body">
      <section className="join-hero">
        <div className="module-eyebrow">LEARN / BUILD / CONNECT</div>
        <h2>Find your people.<br/><em>Build what’s next.</em></h2>
        <p>Join the CSI VIT Chennai community. Create your member profile, explore technical interests and take part in a campus community built around learning and collaboration.</p>
        <div className="join-perks"><span><Code2 size={13}/> BUILD PROJECTS</span><span><Users size={13}/> MEET YOUR COMMUNITY</span><span><Rocket size={13}/> GROW TOGETHER</span></div>
        <div className="join-visual"><div className="join-orbit"/><div className="join-orbit orbit-two"/><div className="join-emblem"><img src="./csi-vitc-logo.svg" alt="CSI VIT Chennai"/></div><span className="join-visual-label">CSI VIT CHENNAI</span></div>
      </section>
      <section className="join-auth">
        <div className="join-auth-head"><span className="module-eyebrow">MEMBER PORTAL / SECURE ACCESS</span><h3>{step === "member" ? "Welcome to CSI." : step === "profile" ? "Complete your profile." : step === "code" ? "Verify your email." : "Join the community."}</h3><p>{step === "member" ? "Your verified account and student profile are saved." : step === "profile" ? "Your VIT email is verified. Add your student details to finish joining." : step === "code" ? `Enter the six-digit code sent to ${email}.` : "Use your official VIT email to create an account or sign in to your existing member profile."}</p></div>
        {step === "access" && <>
          <div className="join-auth-tabs"><button className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")} type="button">Create account</button><button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")} type="button">Member login</button></div>
          <form className="join-form" onSubmit={submitEmail}><label>VIT EMAIL ADDRESS<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="yourname@vitstudent.ac.in" autoComplete="email"/></label><button className="join-submit" disabled={busy}>{busy ? "SENDING CODE…" : mode === "signup" ? "CONTINUE TO SIGN UP ↗" : "CONTINUE TO LOGIN ↗"}</button></form>
        </>}
        {step === "code" && <form className="join-form" onSubmit={verifyEmail}><label>6-DIGIT VERIFICATION CODE<input inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="000000" autoComplete="one-time-code"/></label><button className="join-submit" disabled={busy}>{busy ? "VERIFYING…" : "VERIFY & CONTINUE ↗"}</button><button className="join-forgot" type="button" onClick={()=>{setStep("access");setCode("");}}>Use a different email</button></form>}
        {step === "profile" && <form className="join-form" onSubmit={saveProfile}>
          <label>FULL NAME<input required maxLength={100} value={form.full_name} onChange={e=>update("full_name",e.target.value)} placeholder="Your name"/></label>
          <label>REGISTRATION NUMBER<input required maxLength={30} value={form.registration_number} onChange={e=>update("registration_number",e.target.value)} placeholder="Your VIT registration number"/></label>
          <div className="join-form-row"><label>SCHOOL / BRANCH<input required value={form.branch} onChange={e=>update("branch",e.target.value)} placeholder="e.g. SENSE / CSE"/></label><label>YEAR OF STUDY<select required value={form.study_year} onChange={e=>update("study_year",e.target.value)}><option value="">Select year</option>{["1st Year","2nd Year","3rd Year","4th Year"].map(x=><option key={x}>{x}</option>)}</select></label></div>
          <label>AREAS OF INTEREST</label><div className="join-interests">{interests.map(item=><button key={item} type="button" className={form.interests.includes(item)?"interest on":"interest"} onClick={()=>update("interests",form.interests.includes(item)?form.interests.filter(x=>x!==item):[...form.interests,item])}>{item}</button>)}</div>
          <button className="join-submit" disabled={busy}>{busy ? "SAVING PROFILE…" : "CREATE MEMBER PROFILE ↗"}</button>
        </form>}
        {step === "member" && <div className="join-member-card"><div className="join-member-check">✓</div><strong>{profile?.full_name}</strong><span>{profile?.email}</span><p>{profile?.registration_number} · {profile?.branch} · {profile?.study_year}</p><div className="join-member-interests">{(profile?.interests || []).map(x=><small key={x}>{x}</small>)}</div><button className="join-submit" onClick={editProfile}>EDIT MEMBER PROFILE</button><button className="join-forgot" onClick={signOut}>Sign out</button></div>}
        {message && <div className={error ? "join-notice error" : "join-notice"} role="status">{message}</div>}
        <p className="join-terms">Email verification is required. Your profile is stored securely and linked to your verified VIT email. Never share your verification code.</p>
      </section>
    </div>
  </div>;
}

function WindowContent({ id, onOpen }) {
  if (id === "join") return <JoinPortal/>;
  if (id === "journey") return <JourneyContent/>;
  if (id === "gallery") return <GalleryContent/>;
  if (id === "nova") return <NovaContent onOpen={onOpen}/>;
  if (id === "files") return <ResourceHub/>;
  if (id === "terminal") return <TerminalContent onOpen={onOpen}/>;
  if (id === "contact") return <div className="contact-panel">
    <div className="module-eyebrow">OPEN CHANNEL / 09 — CONTACT CSI VITC</div>
    <h2><TypewriterText text="Have an idea?" speed={34}/><br/><TypewriterText text="Let's connect." speed={34} delay={560}/></h2>
    <p><TypewriterText text="For chapter enquiries, collaborations, event partnerships and general communication, reach out through the chapter email." speed={10} delay={700}/></p>
    <a className="neon-button" href="mailto:csi.vitc@gmail.com">EMAIL THE CHAPTER <ArrowUpRight size={15}/></a>
    <div className="contact-lines"><span>EMAIL</span><strong>csi.vitc@gmail.com</strong><span>INSTITUTION</span><strong>VIT Chennai</strong><span>CHAPTER</span><strong>Computer Society of India · Student Chapter</strong></div>
    <div className="social-links"><a href="https://github.com/Keerrthanahey/Nexus-CSI-Website" target="_blank" rel="noreferrer" aria-label="CSI VITC website GitHub"><Github size={17}/></a><a href="https://www.instagram.com/csi.vitc/" target="_blank" rel="noreferrer" aria-label="CSI VITC Instagram"><Instagram size={17}/></a></div>
  </div>;
  const data = modules[id] || modules.about;
  return <div className="module-content">
    <div className="module-eyebrow">{data.eyebrow} <span>● CSI VITC</span></div>
    <div className="module-main">
      <div className="module-copy"><h2><TypewriterText text={data.title} speed={32}/></h2><p><TypewriterText text={data.description} speed={11} delay={520}/></p>
        <div className="module-tags">{data.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="module-metric"><strong>{data.metric}</strong><span>{data.metricLabel}</span><div className="metric-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
    </div>
    <CardGrid cards={data.cards}/>
    <div className="module-bottom"><span>COMPUTER SOCIETY OF INDIA · VIT CHENNAI</span><span>CSI / 2026</span></div>
  </div>;
}

function TerminalContent({ onOpen }) {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState(["CSI VITC TERMINAL · zsh-compatible demo shell", "Welcome. This terminal runs local CSI navigation and utility commands.", "Type 'help' to see what you can do.", ""]);
  const [commandLog, setCommandLog] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [history]);

  const write = (...lines) => setHistory(old => [...old, ...lines, ""]);
  const run = e => {
    e.preventDefault();
    const raw = command.trim();
    if (!raw) return;
    const parts = raw.match(/(?:[^\\s"]+|"[^"]*")+/g) || [];
    const cmd = (parts.shift() || "").toLowerCase();
    const args = parts.map(part => part.replace(/^"|"$/g, ""));
    const arg = args.join(" ");
    setCommandLog(old => [...old, raw]);
    setHistoryIndex(-1);
    setHistory(old => [...old, `visitor@csi-vitchennai ~ % ${raw}`]);

    const sectionAliases = {
      about: "about", domains: "domains", domain: "domains", departments: "departments", teams: "departments",
      projects: "projects", events: "events", event: "events", journey: "journey", gallery: "gallery", nova: "nova", resources: "files", people: "team", team: "team",
      join: "join", contact: "contact", resources: "files", files: "files", terminal: "terminal"
    };
    let output = [];
    if (cmd === "help" || cmd === "man") {
      output = [
        "CSI VITC TERMINAL — COMMANDS",
        "  help                 show this help page",
        "  ls [apps|links]      list apps or official links",
        "  open <app>           open a CSI desktop app",
        "  about | domains      quick CSI information",
        "  whoami | pwd | date  shell utilities",
        "  echo <text>          print text",
        "  history              show recent commands",
        "  clear                clear terminal output",
        "  neofetch             show desktop system information",
        "  github | instagram   open official CSI destinations",
        "  origin               show CSI ORIGIN information",
        "  contact              show chapter contact details",
        "",
        "TIP: use ↑ and ↓ to navigate command history."
      ];
    } else if (cmd === "clear" || cmd === "cls") {
      setHistory(["CSI VITC TERMINAL · session cleared", ""]);
      setCommand("");
      return;
    } else if (cmd === "ls") {
      if (args[0] === "links") output = ["https://github.com/CSI-VITC/CSI-site", "https://github.com/Keerrthanahey/Nexus-CSI-Website", "https://www.instagram.com/csi.vitc/", "https://origin.csivitc.online/"];
      else output = ["Applications:", ...apps.map(app => `  ${app.id.padEnd(14)} — ${app.name}`), "", "Try: open events"];
    } else if (cmd === "open" || cmd === "launch") {
      const target = (args[0] || "").toLowerCase();
      if (sectionAliases[target]) {
        output = [`Opening ${sectionAliases[target]}…`];
        onOpen(sectionAliases[target]);
      } else output = [`No app named "${target}". Run 'ls' to list available apps.`];
    } else if (sectionAliases[cmd]) {
      output = [`Opening ${sectionAliases[cmd]}…`];
      onOpen(sectionAliases[cmd]);
    } else if (cmd === "whoami") output = ["visitor", "Access: public · Environment: CSI VIT Chennai desktop"];
    else if (cmd === "pwd") output = ["/Users/visitor/Desktop/CSI-VITC"];
    else if (cmd === "date") output = [new Date().toString()];
    else if (cmd === "echo") output = [arg];
    else if (cmd === "history") output = commandLog.length ? commandLog.map((item, i) => `  ${String(i + 1).padStart(2, " ")}  ${item}`) : ["No previous commands."];
    else if (cmd === "uname") output = ["CSI-VITC Darwin 26.0.0 WebKit Desktop x86_64"];
    else if (cmd === "neofetch") output = [
      "       .----.       visitor@csi-vitc",
      "      / .--. \\      ----------------",
      "     / /    \\ \\     OS: CSI Desktop",
      "     | | CSI | |     Host: VIT Chennai",
      "     \\ \\____/ /     Shell: csi-zsh 1.0",
      "      '------'      Apps: 10 · Network: online",
      "                     Theme: Midnight Glass"
    ];
    else if (cmd === "about") output = ["Computer Society of India · VIT Chennai", "A student technology community to learn, build and connect."];
    else if (cmd === "domains") output = ["Software & Web · AI & Data Science · Cybersecurity · Cloud & Networks · Emerging Tech · Design & Product"];
    else if (cmd === "origin") output = ["CSI ORIGIN ’26 · 28–29 August 2026", "24-hour national hackathon · VIT Chennai", "More: https://origin.csivitc.online/"];
    else if (cmd === "contact") output = ["Email: csi.vitc@gmail.com", "Instagram: https://www.instagram.com/csi.vitc/"];
    else if (cmd === "github") { output = ["Opening CSI VITC website repository…"]; window.open("https://github.com/Keerrthanahey/Nexus-CSI-Website", "_blank", "noopener,noreferrer"); }
    else if (cmd === "instagram") { output = ["Opening @csi.vitc…"]; window.open("https://www.instagram.com/csi.vitc/", "_blank", "noopener,noreferrer"); }
    else if (cmd === "sudo") output = ["visitor is not in the sudoers file. This incident will be reported to the CSI committee. (just kidding)"];
    else if (cmd === "exit" || cmd === "quit") output = ["This terminal is part of the CSI desktop. Close it using the red window control."];
    else output = [`zsh: command not found: ${cmd}`, "Run 'help' to see supported commands."];
    write(...output);
    setCommand("");
  };

  const handleKeyDown = e => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!commandLog.length) return;
      const next = historyIndex < 0 ? commandLog.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setCommand(commandLog[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < 0) return;
      const next = historyIndex + 1;
      if (next >= commandLog.length) { setHistoryIndex(-1); setCommand(""); }
      else { setHistoryIndex(next); setCommand(commandLog[next]); }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const matches = apps.map(app => app.id).filter(id => id.startsWith(command.trim().toLowerCase()));
      if (matches.length === 1) setCommand(matches[0]);
    }
  };

  return <div className="terminal-content" onClick={() => inputRef.current?.focus()}>
    <div className="terminal-topline"><div><span className="terminal-led"/><span className="terminal-led amber"/><span className="terminal-led green"/></div><span>zsh — visitor@csi-vitc — 80×24</span><span className="terminal-online">● LOCAL SHELL</span></div>
    <div className="terminal-output" ref={outputRef} role="log" aria-live="polite">{history.map((line,i)=><div className={line.startsWith("visitor@") ? "terminal-command-line" : "terminal-response-line"} key={i}>{line || "\u00a0"}</div>)}</div>
    <form onSubmit={run} className="terminal-form">
      <span className="terminal-prompt">visitor@csi-vitc <b>~</b> %</span>
      <input ref={inputRef} value={command} onChange={e=>setCommand(e.target.value)} onKeyDown={handleKeyDown} autoComplete="off" autoCapitalize="off" spellCheck="false" placeholder="enter a command…" aria-label="Terminal command"/>
      <button type="submit" aria-label="Run command"><ArrowUpRight size={15}/></button>
    </form>
    <div className="terminal-footnote"><span>↑↓ HISTORY</span><span>TAB AUTOCOMPLETE</span><span>HELP FOR COMMANDS</span></div>
  </div>;
}

function AppWindow({ id, title, active, onClose, onMinimize, onFocus, onOpen }) {
  const [maximized, setMaximized] = useState(false);
  const Icon = apps.find(a=>a.id===id)?.icon || Monitor;
  return <motion.section drag={!maximized} dragMomentum={false} onPointerDown={onFocus}
    initial={{ opacity: 0, scale: .92, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: .94, y: 12 }} transition={{ type: "spring", stiffness: 280, damping: 26 }}
    className={"app-window " + (maximized ? "maximized " : "") + (active ? "active" : "")}>
    <header className="window-titlebar">
      <div className="window-controls">
        <button className="control close" onClick={onClose} aria-label="Close window"><X size={10}/></button>
        <button className="control minimize" onClick={onMinimize} aria-label="Minimize window"><Minus size={10}/></button>
        <button className="control maximize" onClick={()=>setMaximized(v=>!v)} aria-label="Toggle maximize"><Maximize2 size={9}/></button>
      </div>
      <div className="window-title"><Icon size={13}/><span>{title}</span></div>
      <span className="window-status">● CSI VITC</span>
    </header>
    <div className="window-body"><WindowContent id={id} onOpen={onOpen}/></div>
    <div className="window-resize-hint">CSI / APP WINDOW</div>
  </motion.section>;
}

function Launchpad({ open, onClose, onOpen }) {
  return <AnimatePresence>{open && <motion.div className="launchpad-overlay" initial={{opacity:0,backdropFilter:"blur(0px)"}} animate={{opacity:1,backdropFilter:"blur(18px)"}} exit={{opacity:0}} onClick={onClose}>
    <motion.div className="launchpad" initial={{y:24,scale:.96}} animate={{y:0,scale:1}} exit={{y:18,scale:.97}} onClick={e=>e.stopPropagation()}>
      <div className="launchpad-head"><div><span className="module-eyebrow">CSI APPLICATION GRID</span><h2>Explore CSI<span>.</span></h2></div><button className="icon-button" onClick={onClose}><X size={18}/></button></div>
      <div className="launch-grid">{apps.map(app=>{const Icon=app.icon;return <button key={app.id} className="launch-item" onClick={()=>{onOpen(app.id);onClose();}}><span className={"app-icon "+app.color}>{iconSources[app.id] ? <img src={iconSources[app.id]} alt="" draggable="false"/> : <Icon size={23}/>}</span><strong>{app.name}</strong><small>{app.short}</small></button>;})}</div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

function DockIcon({ app, mouseX, onOpen, isOpen }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const distance = useTransform(mouseX, value => {
    const bounds = ref.current?.getBoundingClientRect() ?? { left: 0, width: 0 };
    return value - bounds.left - bounds.width / 2;
  });
  const widthSync = useTransform(distance, [-150, 0, 150], [50, 80, 50]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 200, damping: 15 });
  const Icon = app.icon;
  return <div className="dock-icon-wrap" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <motion.button ref={ref} type="button" className={"mac-dock-item " + (isOpen ? "running" : "")}
      style={{ width, height: width, flex: "0 0 auto" }} onClick={onOpen}
      whileTap={{ scale: 0.9 }} aria-label={"Open " + app.name}>
      {iconSources[app.id] ? <img src={iconSources[app.id]} alt="" draggable="false"/> : <Icon size={25}/>}
    </motion.button>
    <span className={"mac-dock-tooltip " + (hovered ? "visible" : "")}>{app.id === "terminal" ? "CSI Terminal" : app.name}</span>
  </div>;
}

function MacDock({ openWindows, onOpen, onLaunchpad }) {
  const mouseX = useMotionValue(Infinity);
  const dockApps = apps.filter(app => ["about", "domains", "events", "projects", "terminal"].includes(app.id));
  return <nav className="mac-dock" aria-label="macOS application dock"
    onMouseMove={event => mouseX.set(event.clientX)} onMouseLeave={() => mouseX.set(Infinity)}>
    {dockApps.map(app => <DockIcon key={app.id} app={app} mouseX={mouseX}
      isOpen={openWindows.includes(app.id)} onOpen={() => onOpen(app.id)}/>)}
    <span className="mac-dock-divider"/>
    <DockIcon app={{id:"launchpad",name:"Launchpad",icon:Grid3X3}} mouseX={mouseX}
      isOpen={false} onOpen={onLaunchpad}/>
  </nav>;
}

function CursorGlow() {
  const pointerX = useMotionValue(-500), pointerY = useMotionValue(-500);
  const glowX = useSpring(pointerX, { stiffness: 1100, damping: 38, mass: .035 });
  const glowY = useSpring(pointerY, { stiffness: 1100, damping: 38, mass: .035 });
  const [visible,setVisible] = useState(false);
  useEffect(() => {
    const move = e => { pointerX.set(e.clientX); pointerY.set(e.clientY); setVisible(true); };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove",move,{passive:true});
    document.addEventListener("mouseleave",leave);
    return () => { window.removeEventListener("pointermove",move); document.removeEventListener("mouseleave",leave); };
  },[pointerX,pointerY]);
  return <>
    <motion.div aria-hidden="true" className={"cursor-aura"+(visible?" is-visible":"")} style={{x:glowX,y:glowY}}/>
    <motion.div aria-hidden="true" className={"cursor-core"+(visible?" is-visible":"")} style={{x:pointerX,y:pointerY}}/>
  </>;
}

function MacCalendar({ onClose }) {
  const [month,setMonth] = useState(() => new Date(new Date().getFullYear(),new Date().getMonth(),1));
  const [selected,setSelected] = useState(() => new Date());
  const today = new Date();
  const firstDay = new Date(month.getFullYear(),month.getMonth(),1).getDay();
  const daysInMonth = new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  const cells = [...Array(firstDay).fill(null),...Array.from({length:daysInMonth},(_,i)=>i+1)];
  const monthLabel = new Intl.DateTimeFormat([], {month:"long",year:"numeric"}).format(month);
  const selectedLabel = new Intl.DateTimeFormat([], {weekday:"long",month:"long",day:"numeric"}).format(selected);
  const sameDay = (a,b) => a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();
  const shiftMonth = amount => setMonth(new Date(month.getFullYear(),month.getMonth()+amount,1));
  const panelRef = useRef(null);
  useEffect(() => {
    const outside = e => { if(panelRef.current && !panelRef.current.contains(e.target)) onClose(); };
    const escape = e => { if(e.key==="Escape") onClose(); };
    document.addEventListener("pointerdown",outside);
    document.addEventListener("keydown",escape);
    return () => { document.removeEventListener("pointerdown",outside); document.removeEventListener("keydown",escape); };
  },[onClose]);
  return <motion.section ref={panelRef} className="mac-calendar-popover" initial={{opacity:0,y:-8,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8,scale:.97}} aria-label="Calendar">
    <div className="calendar-topline"><span className="calendar-app-dot"/><span>CALENDAR</span><button onClick={onClose} aria-label="Close calendar">×</button></div>
    <div className="calendar-heading"><div><small>DATE</small><strong>{new Intl.DateTimeFormat([], {weekday:"short"}).format(selected)}</strong><b>{selected.getDate()}</b></div><div className="calendar-month-controls"><button onClick={()=>shiftMonth(-1)} aria-label="Previous month">‹</button><strong>{monthLabel}</strong><button onClick={()=>shiftMonth(1)} aria-label="Next month">›</button></div></div>
    <div className="calendar-grid">
      {["S","M","T","W","T","F","S"].map((d,i)=><span className="calendar-weekday" key={i}>{d}</span>)}
      {cells.map((day,i)=>day===null?<span key={"blank-"+i}/>:<button key={day} className={(sameDay(selected,new Date(month.getFullYear(),month.getMonth(),day))?"selected ":"")+(sameDay(today,new Date(month.getFullYear(),month.getMonth(),day))?"today":"")} onClick={()=>setSelected(new Date(month.getFullYear(),month.getMonth(),day))}>{day}</button>)}
    </div>
    <div className="calendar-agenda"><span className="calendar-agenda-date">{selectedLabel}</span><strong>No events scheduled</strong><small>Your day is clear.</small></div>
    <button className="calendar-today" onClick={()=>{setSelected(today);setMonth(new Date(today.getFullYear(),today.getMonth(),1));}}>Go to Today</button>
  </motion.section>;
}

function App() {
  const [openWindows, setOpenWindows] = useState([]);
  const [active, setActive] = useState("");
  const [minimized, setMinimized] = useState([]);
  const [launchOpen, setLaunchOpen] = useState(false);
  const [clock, setClock] = useState("");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat([], {hour:"2-digit",minute:"2-digit"}).format(new Date()));
    update(); const timer=setInterval(update,10000); return ()=>clearInterval(timer);
  }, []);
  useEffect(() => {
    const move = e => {
      document.documentElement.style.setProperty("--pointer-x", e.clientX + "px");
      document.documentElement.style.setProperty("--pointer-y", e.clientY + "px");
    };
    window.addEventListener("pointermove", move, {passive:true});
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const handleDesktopKeys = event => {
      if ((event.metaKey || event.ctrlKey) && event.code === "Space") {
        event.preventDefault();
        setSearchOpen(value => !value);
      }
      if (event.key === "Escape") {
        setLaunchOpen(false);
        setSearchOpen(false);
        setCalendarOpen(false);
      }
    };
    window.addEventListener("keydown", handleDesktopKeys);
    return () => window.removeEventListener("keydown", handleDesktopKeys);
  }, []);

  const openApp = id => {
    if (id === "launchpad") { setLaunchOpen(true); return; }
    setOpenWindows(old=>old.includes(id)?old:[...old,id]);
    setMinimized(old=>old.filter(x=>x!==id));
    setActive(id);
  };
  const closeApp = id => { setOpenWindows(old=>old.filter(x=>x!==id)); setMinimized(old=>old.filter(x=>x!==id)); const next=openWindows.filter(x=>x!==id);setActive(next.length?next[next.length-1]:""); };
  const minimizeApp = id => { setMinimized(old=>[...old,id]); const next=openWindows.filter(x=>x!==id && !minimized.includes(x));setActive(next.length?next[next.length-1]:""); };
  const visibleApps = useMemo(()=>apps.filter(a=>a.name.toLowerCase().includes(search.toLowerCase())),[search]);

  return <main className="desktop">
    <div className="wallpaper-grid"/><div className="wallpaper-glow glow-cyan"/><div className="wallpaper-glow glow-purple"/>
    <div className="liquid-orb orb-one" aria-hidden="true"/><div className="liquid-orb orb-two" aria-hidden="true"/>
    <CursorGlow/>
    

    <header className="mac-menubar">
      <div className="mac-menu-left">
        <button className="mac-apple" aria-label="CSI home" onClick={()=>{setLaunchOpen(v=>!v);}}><img src="./csi-vitc-logo.svg" alt="CSI"/></button>
        <button className="mac-menu-brand" onClick={()=>setLaunchOpen(v=>!v)}>CSI VIT CHENNAI</button>
        <button className="mac-menu-item" onClick={()=>setLaunchOpen(v=>!v)}>File</button>
        <button className="mac-menu-item" onClick={()=>setSearchOpen(v=>!v)}>Edit</button>
        <button className="mac-menu-item" onClick={()=>setLaunchOpen(v=>!v)}>View</button>
        <button className="mac-menu-item" onClick={()=>setLaunchOpen(v=>!v)}>Window</button>
        <button className="mac-menu-item" onClick={()=>setSearchOpen(v=>!v)}>Help</button>
      </div>
      <div className="mac-menu-right">
        <span className="mac-status"><Wifi size={14}/></span>
        <span className="mac-status"><Battery size={16}/></span>
        <button className="mac-status" onClick={()=>setSearchOpen(v=>!v)} aria-label="Search"><Search size={15}/></button>
        <button className={"mac-clock"+(calendarOpen?" active":"")} onClick={()=>setCalendarOpen(v=>!v)} aria-label="Open calendar" aria-expanded={calendarOpen}>{new Intl.DateTimeFormat([], {weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date())}<CalendarDays size={13}/></button>
      </div>
    </header>

    <div className="mac-desktop-icons">
      {apps.filter(app=>["about","domains","projects","events","departments","team","join","contact","files","journey","gallery","nova"].includes(app.id)).map(app=>{const Icon=app.icon;return <button key={app.id} className="mac-desktop-icon" onDoubleClick={()=>openApp(app.id)} onClick={e=>e.currentTarget.classList.toggle("selected")}><span className={"mac-file-icon "+app.color}>{iconSources[app.id] ? <img src={iconSources[app.id]} alt="" draggable="false"/> : <Icon size={25}/>}</span><span>{app.name}</span></button>;})}
    </div>

    <div className="hero-code-field" aria-hidden="true">
      {["const future = build();","0101 / CREATE / 1010","while(ideas) innovate();","<community />","git push origin dreams","AI · WEB · CLOUD · DESIGN","function makeImpact() { }","01001000 01001001","console.log('hello, world')","import { curiosity } from 'you';","// learn. build. repeat.","<open-source />"].map((item,i)=><span key={item} className={"code-float code-float-"+i}>{item}</span>)}
    </div>
   <section className="mac-desktop-brand hero-stage">
      <div className="hero-center-lockup">
        <button className="hero-emblem-button" type="button" onClick={()=>openApp("about")} aria-label="Explore CSI VIT Chennai">
          <span className="hero-emblem-orbit orbit-a" aria-hidden="true"/>
          <span className="hero-emblem-orbit orbit-b" aria-hidden="true"/>
          <span className="hero-emblem-halo" aria-hidden="true"/>
          <img className="hero-emblem-image" src="./csi-vitc-logo.svg" alt="CSI VIT Chennai logo"/>
        </button>
        <div className="hero-center-title">COMPUTER SOCIETY <span>OF INDIA</span></div>
        <div className="hero-center-campus">VIT CHENNAI</div>
        <p className="hero-description">A community to learn, build, innovate and shape what's next.</p>
        <div className="hero-actions">
          <button className="hero-primary" onClick={()=>openApp("events")}>EXPLORE EVENTS <ArrowUpRight size={14}/></button>
          <button className="hero-secondary" onClick={()=>openApp("join")}>JOIN THE TEAM <ArrowUpRight size={14}/></button>
        </div>
      </div>
    </section>

    <AnimatePresence>{openWindows.filter(id=>!minimized.includes(id)).map(id=><AppWindow key={id} id={id} title={apps.find(a=>a.id===id)?.name || id} active={active===id} onClose={()=>closeApp(id)} onMinimize={()=>minimizeApp(id)} onFocus={()=>setActive(id)} onOpen={openApp}/>)}</AnimatePresence>

    <AnimatePresence>{searchOpen && <motion.div className="search-panel" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><div className="search-input"><Search size={16}/><input autoFocus placeholder="Search CSI sections..." value={search} onChange={e=>setSearch(e.target.value)}/><button onClick={()=>{setSearchOpen(false);setSearch("");}}><X size={15}/></button></div><div className="search-results">{visibleApps.map(app=><button key={app.id} onClick={()=>{openApp(app.id);setSearchOpen(false);setSearch("");}}><app.icon size={16}/>{app.name}<ChevronRight size={14}/></button>)}</div></motion.div>}</AnimatePresence>

    <Launchpad open={launchOpen} onClose={()=>setLaunchOpen(false)} onOpen={openApp}/>


    <MacDock openWindows={openWindows.filter(id=>!minimized.includes(id))} onOpen={openApp} onLaunchpad={()=>setLaunchOpen(v=>!v)}/>
    
  </main>;
}

createRoot(document.getElementById("root")).render(<App />);
