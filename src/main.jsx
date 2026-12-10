import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import {
  Terminal, Folder, CalendarDays, Code2, Users, Layers3, Mail, Search,
  Wifi, Battery, Command, X, Minus, Maximize2, ArrowUpRight, Github,
  Monitor, Grid3X3, ChevronRight, Cpu, Sparkles, Globe2, FileText, Settings2,
  GraduationCap, Network, Lightbulb, Trophy, BookOpen, BriefcaseBusiness,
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
  { id: "files", name: "Resources", short: "RESOURCES", icon: Folder, color: "yellow", hint: "Useful links and archives" }
];

const modules = {
  about: {
    eyebrow: "CSI / 01 — WHO WE ARE",
    title: "Technology moves forward when people move together.",
    description: "The Computer Society of India (CSI) is a not-for-profit professional society that brings together people working across computing, information technology, education and research. The CSI VIT Chennai student chapter creates a campus space to learn, build, collaborate and connect with the wider technology community.",
    metric: "1965",
    metricLabel: "CSI ESTABLISHED",
    cards: [
      { icon: Globe2, title: "A national community", text: "CSI was registered on 6 March 1965. It works to advance the theory and practice of computer science, engineering and information technology in India." },
      { icon: Lightbulb, title: "Learn by doing", text: "Technical talks, workshops, conferences, competitions and projects help students turn curiosity into practical skills." },
      { icon: Network, title: "Connect disciplines", text: "A community that brings students, professionals, researchers and industry together to exchange knowledge and ideas." },
      { icon: Layers3, title: "Five national divisions", text: "CSI’s technical structure spans Systems, Software, Applications, Communications, and Education & Research." },
      { icon: GraduationCap, title: "Student development", text: "Student branches create opportunities for technical talks, seminars, conferences, training programmes, programming contests and practical learning." }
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
      { icon: Lightbulb, title: "Workshops & masterclasses", text: "Hands-on sessions designed to make complex tools and technologies easier to explore through guided practice." },
      { icon: Users, title: "Talks & community events", text: "Meet practitioners, hear different perspectives, exchange ideas and grow your network." },
      { icon: Code2, title: "Challenges & hackathons", text: "Team up, solve real-world problems, prototype quickly and take your ideas from concept to demo." }
    ],
    tags: ["Hackathons", "Workshops", "Tech talks", "Competitions"]
  },
  departments: {
    eyebrow: "COLLECTIVE / 05 — GET INVOLVED",
    title: "Different strengths. One shared mission.",
    description: "A student chapter runs on people who bring different skills to the table. These are the key ways to contribute to CSI activities and create meaningful experiences for the community.",
    metric: "TEAM",
    metricLabel: "MAKE IT HAPPEN",
    cards: [
      { icon: Code2, title: "Technical & Projects", text: "Build demos, explore tools, mentor peers and help shape technical experiences." },
      { icon: CalendarDays, title: "Events & Operations", text: "Plan timelines, coordinate venues, manage registrations and make events run smoothly." },
      { icon: Palette, title: "Design & Creatives", text: "Create visual identities, posters, presentations and engaging digital experiences." },
      { icon: Megaphone, title: "Media & Outreach", text: "Tell the chapter's stories, manage communications and connect with the wider community." }
    ],
    tags: ["Technical", "Events", "Design", "Outreach"]
  },
  team: {
    eyebrow: "PEOPLE / 06 — THE COMMUNITY",
    title: "The people are the real interface.",
    description: "CSI VIT Chennai is powered by students, faculty support, mentors, speakers, collaborators and everyone who contributes time and ideas. This section is ready for the verified current office-bearer and organising committee roster.",
    metric: "CSI",
    metricLabel: "VIT CHENNAI",
    cards: [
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
      <h2>{current.title}</h2><p>{current.text}</p>
      <div className="hub-links">{current.links.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => onOpen(item.id)}><Icon size={16}/><span>{item.label}</span><ArrowUpRight size={13}/></button>; })}</div>
    </div>
    <div className="hub-footer"><span>LEARN / BUILD / CONNECT</span><a href="https://www.instagram.com/csi.vitc/" target="_blank" rel="noreferrer"><Instagram size={14}/> @CSI.VITC</a></div>
  </aside>;
}


function CardGrid({ cards }) {
  return <div className="info-grid">{cards.map((card, index) => {
    const Icon = card.icon;
    return <motion.article className="info-card" key={card.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }}>
      <span className="info-icon"><Icon size={17}/></span>
      <h3>{card.title}</h3><p>{card.text}</p>
      {card.link && <a className="card-link" href={card.link} target="_blank" rel="noreferrer">{card.linkLabel || "Explore"} <ArrowUpRight size={13}/></a>}
    </motion.article>;
  })}</div>;
}

function WindowContent({ id, onOpen }) {
  if (id === "terminal") return <TerminalContent onOpen={onOpen}/>;
  if (id === "contact") return <div className="contact-panel">
    <div className="module-eyebrow">OPEN CHANNEL / 09 — CONTACT CSI VITC</div>
    <h2>Have an idea?<br/><em>Let's connect.</em></h2>
    <p>For chapter enquiries, collaborations, event partnerships and general communication, reach out through the chapter email.</p>
    <a className="neon-button" href="mailto:csi.vitc@gmail.com">EMAIL THE CHAPTER <ArrowUpRight size={15}/></a>
    <div className="contact-lines"><span>EMAIL</span><strong>csi.vitc@gmail.com</strong><span>INSTITUTION</span><strong>VIT Chennai</strong><span>CHAPTER</span><strong>Computer Society of India · Student Chapter</strong></div>
    <div className="social-links"><a href="https://github.com/Keerrthanahey/Nexus-CSI-Website" target="_blank" rel="noreferrer" aria-label="CSI VITC website GitHub"><Github size={17}/></a><a href="https://www.instagram.com/csi.vitc/" target="_blank" rel="noreferrer" aria-label="CSI VITC Instagram"><Instagram size={17}/></a></div>
  </div>;
  const data = modules[id] || modules.about;
  return <div className="module-content">
    <div className="module-eyebrow">{data.eyebrow} <span>● CSI VITC</span></div>
    <div className="module-main">
      <div className="module-copy"><h2>{data.title}</h2><p>{data.description}</p>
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
      projects: "projects", events: "events", event: "events", people: "team", team: "team",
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
      <div className="launch-grid">{apps.map(app=>{const Icon=app.icon;return <button key={app.id} className="launch-item" onClick={()=>{onOpen(app.id);onClose();}}><span className={"app-icon "+app.color}><Icon size={23}/></span><strong>{app.name}</strong><small>{app.short}</small></button>;})}</div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

function App() {
  const [openWindows, setOpenWindows] = useState(["about"]);
  const [active, setActive] = useState("about");
  const [minimized, setMinimized] = useState([]);
  const [launchOpen, setLaunchOpen] = useState(false);
  const [clock, setClock] = useState("");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat([], {hour:"2-digit",minute:"2-digit"}).format(new Date()));
    update(); const timer=setInterval(update,10000); return ()=>clearInterval(timer);
  }, []);
  useEffect(() => {
    const move = e => {
      setPointer({x:e.clientX,y:e.clientY});
      document.documentElement.style.setProperty("--pointer-x", e.clientX + "px");
      document.documentElement.style.setProperty("--pointer-y", e.clientY + "px");
    };
    window.addEventListener("pointermove", move, {passive:true});
    return () => window.removeEventListener("pointermove", move);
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
    <div className="cursor-aura" style={{left:pointer.x,top:pointer.y}} aria-hidden="true"/>
    <div className="cursor-core" style={{left:pointer.x,top:pointer.y}} aria-hidden="true"/>
    <div className="wallpaper-grid"/><div className="wallpaper-glow glow-cyan"/><div className="wallpaper-glow glow-purple"/>
    
    <header className="system-bar">
      <div className="system-left"><span className="system-logo"><img src="./csi-vitc-logo.svg" alt="CSI VIT Chennai logo"/></span><strong>CSI VIT CHENNAI</strong><span className="system-divider">/</span><span className="system-mode">COMPUTER SOCIETY OF INDIA</span></div>
      <div className="system-right"><span className="system-live"><i/> COMMUNITY ONLINE</span><Wifi size={14}/><Battery size={15}/><span className="clock">{clock}</span><button className="icon-button" onClick={()=>setSearchOpen(v=>!v)} aria-label="Search"><Search size={15}/></button></div>
    </header>

    <section className="desktop-content">
      <div className="desktop-copy">
        <motion.div className="hero-emblem" initial={{opacity:0,scale:.82,rotate:-8}} animate={{opacity:1,scale:1,rotate:0}} transition={{type:"spring",stiffness:110,damping:16,delay:.12}}><span className="emblem-orbit orbit-one"/><span className="emblem-orbit orbit-two"/><img src="./csi-vitc-logo.svg" alt="Computer Society of India VIT Chennai emblem"/><span className="emblem-caption">EST. 1965 · VIT CHENNAI</span></motion.div>
        <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.25}} className="desktop-kicker"><span/> COMPUTER SOCIETY OF INDIA · VIT CHENNAI</motion.div>
        <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.35}}>Build the<br/><em>future.</em></motion.h1>
        <motion.p initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.48}}>A student technology community for curious minds. Discover ideas, explore emerging technologies, build projects and connect with people who make things happen.</motion.p>
        <motion.div className="desktop-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.6}}>
          <button className="primary-action" onClick={()=>setLaunchOpen(true)}><Grid3X3 size={15}/> EXPLORE CSI</button>
          <span className="key-hint"><Command size={12}/> OPEN AN APP TO GET STARTED</span>
        </motion.div>
        <div className="desktop-meta"><span>LEARN / BUILD / CONNECT</span><span>VIT CHENNAI <i/></span></div>
      </div>
      <CommunityPanel onOpen={openApp}/>
    </section>

    <div className="kinetic-strip" aria-label="Learn build innovate inspire">
      <div className="kinetic-track"><span>LEARN</span><b>✳</b><span>BUILD</span><b>✳</b><span>INNOVATE</span><b>✳</b><span>INSPIRE</span><b>✳</b><span>EMPOWER</span><b>✳</b><span>LEARN</span><b>✳</b><span>BUILD</span><b>✳</b><span>INNOVATE</span><b>✳</b><span>INSPIRE</span><b>✳</b><span>EMPOWER</span><b>✳</b></div>
    </div>

    <div className="desktop-shortcuts">{apps.slice(0,6).map(app=>{const Icon=app.icon;return <button key={app.id} className="shortcut" onDoubleClick={()=>openApp(app.id)} onClick={()=>openApp(app.id)}><span className={"shortcut-icon "+app.color}><Icon size={20}/></span><span>{app.name}</span></button>;})}</div>

    <AnimatePresence>{openWindows.filter(id=>!minimized.includes(id)).map(id=><AppWindow key={id} id={id} title={apps.find(a=>a.id===id)?.name || id} active={active===id} onClose={()=>closeApp(id)} onMinimize={()=>minimizeApp(id)} onFocus={()=>setActive(id)} onOpen={openApp}/>)}</AnimatePresence>

    <AnimatePresence>{searchOpen && <motion.div className="search-panel" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><div className="search-input"><Search size={16}/><input autoFocus placeholder="Search CSI sections..." value={search} onChange={e=>setSearch(e.target.value)}/><button onClick={()=>{setSearchOpen(false);setSearch("");}}><X size={15}/></button></div><div className="search-results">{visibleApps.map(app=><button key={app.id} onClick={()=>{openApp(app.id);setSearchOpen(false);setSearch("");}}><app.icon size={16}/>{app.name}<ChevronRight size={14}/></button>)}</div></motion.div>}</AnimatePresence>

    <Launchpad open={launchOpen} onClose={()=>setLaunchOpen(false)} onOpen={openApp}/>

    <nav className="dock" aria-label="CSI application dock">
      <button className="dock-launch" onClick={()=>setLaunchOpen(v=>!v)} aria-label="Open launchpad"><Grid3X3 size={21}/></button>
      <span className="dock-separator"/>
      {apps.slice(0,8).map(app=>{const Icon=app.icon;const isOpen=openWindows.includes(app.id);return <button key={app.id} className={"dock-app "+(isOpen?"is-open":"")} onClick={()=>openApp(app.id)} title={app.name}><Icon size={22}/></button>;})}
      <span className="dock-separator"/>
      <button className="dock-settings" onClick={()=>openApp("files")} title="Resources"><Settings2 size={19}/></button>
    </nav>

    <div className="desktop-corner"><span>CSI_VITC / COMMUNITY PORTAL</span><span>© CSI VIT CHENNAI</span></div>
  </main>;
}

createRoot(document.getElementById("root")).render(<App />);
