import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import {
  Terminal, Folder, CalendarDays, Code2, Users, Layers3, Mail, Search,
  Wifi, Battery, Command, X, Minus, Maximize2, ArrowUpRight, Github,
  Monitor, Grid3X3, ChevronRight, Cpu, Sparkles, Globe2, FileText, Settings2
} from "lucide-react";
import "./styles.css";

const apps = [
  { id: "about", name: "About", short: "ABOUT.EXE", icon: Cpu, color: "cyan", hint: "A little about this space" },
  { id: "projects", name: "Projects", short: "PROJECTS", icon: Code2, color: "violet", hint: "Experiments and builds" },
  { id: "events", name: "Events", short: "EVENT_LOG", icon: CalendarDays, color: "blue", hint: "What's happening next" },
  { id: "domains", name: "Domains", short: "DOMAINS", icon: Layers3, color: "pink", hint: "Explore areas of interest" },
  { id: "team", name: "People", short: "CREW", icon: Users, color: "green", hint: "Meet the community" },
  { id: "contact", name: "Contact", short: "CONNECT", icon: Mail, color: "orange", hint: "Start a conversation" },
  { id: "terminal", name: "Terminal", short: "TERMINAL", icon: Terminal, color: "terminal", hint: "A tiny command line" },
  { id: "files", name: "File system", short: "FILES", icon: Folder, color: "yellow", hint: "Browse the archive" }
];

const modules = {
  about: { eyebrow: "SYSTEM / 01", title: "A space for curious minds.", description: "A community built around ideas, experimentation and making things that matter. This is a flexible prototype: replace the sample copy with your own story.", tags: ["Curiosity", "Technology", "Community"], metric: "01", metricLabel: "THE ORIGIN" },
  projects: { eyebrow: "ARCHIVE / 02", title: "Ideas become real here.", description: "A showcase for experiments, prototypes and collaborative builds. Add project summaries, contributors, technologies and links to live demos.", tags: ["Web experiences", "Open source", "Experiments"], metric: "08", metricLabel: "SAMPLE FILES" },
  events: { eyebrow: "UPLINK / 03", title: "Upcoming transmissions.", description: "A home for workshops, talks, meetups and challenges. Replace these sample entries with confirmed dates and registration links.", tags: ["Workshop · TBA", "Build night · TBA", "Community meetup · TBA"], metric: "03", metricLabel: "SAMPLE EVENTS" },
  domains: { eyebrow: "SECTORS / 04", title: "Choose a field to explore.", description: "Different disciplines, one shared curiosity. Each domain can grow into its own page, project collection or learning track.", tags: ["Development", "Design", "Research", "Media", "Operations", "Outreach"], metric: "06", metricLabel: "DOMAINS" },
  team: { eyebrow: "CREW / 05", title: "Made better together.", description: "Introduce the people behind the work. Add approved names, roles, portraits and profile links when the details are ready.", tags: ["Leadership", "Core team", "Contributors"], metric: "∞", metricLabel: "POSSIBILITIES" },
  files: { eyebrow: "DATA BANK / 06", title: "The archive is waiting.", description: "Use this space for resources, documentation, useful links and downloadable material. The file cards below are visual placeholders.", tags: ["Getting started.pdf", "Brand assets.zip", "Community guide.md"], metric: "03", metricLabel: "SAMPLE FILES" }
};

function PixelPlanet() {
  return <div className="planet-wrap" aria-hidden="true">
    <div className="planet-grid" />
    <div className="pixel-planet">
      <span className="planet-shine" />
      <span className="planet-crater crater-a" />
      <span className="planet-crater crater-b" />
      <span className="planet-crater crater-c" />
    </div>
    <div className="planet-orbit orbit-a" />
    <div className="planet-orbit orbit-b" />
    <span className="planet-satellite">✦</span>
    <span className="planet-coordinate">34° 08' 12.4"N<br/>118° 19' 03.2"W</span>
  </div>;
}

function BootScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let frame;
    const tick = now => {
      const next = Math.min(100, Math.round((now - start) / 15));
      setProgress(next);
      if (next < 100) frame = requestAnimationFrame(tick);
      else setTimeout(onFinish, 350);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onFinish]);
  return <motion.div className="boot-screen" exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: .55 }}>
    <div className="boot-mark"><span>NX</span></div>
    <p className="boot-kicker">PERSONAL COMPUTING ENVIRONMENT</p>
    <h1>WELCOME<span> BACK.</span></h1>
    <div className="boot-progress"><span style={{ width: progress + "%" }} /></div>
    <div className="boot-meta"><span>INITIALISING INTERFACE</span><span>{String(progress).padStart(3, "0")}%</span></div>
    <div className="boot-scanlines" />
  </motion.div>;
}

function WindowContent({ id, onOpen }) {
  if (id === "terminal") return <TerminalContent onOpen={onOpen} />;
  if (id === "contact") return <div className="contact-panel">
    <div className="module-eyebrow">OPEN CHANNEL / 07</div><h2>Let's build<br/><em>something.</em></h2>
    <p>Have a question, an idea or something worth collaborating on? Send a signal.</p>
    <a className="neon-button" href="mailto:hello@example.com">SEND A MESSAGE <ArrowUpRight size={15}/></a>
    <div className="contact-lines"><span>EMAIL</span><strong>hello@example.com</strong><span>ELSEWHERE</span><strong>Social links coming soon</strong></div>
  </div>;
  const data = modules[id] || modules.about;
  return <div className="module-content">
    <div className="module-eyebrow">{data.eyebrow} <span>● ONLINE</span></div>
    <div className="module-main">
      <div className="module-copy"><h2>{data.title}</h2><p>{data.description}</p>
        <div className="module-tags">{data.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="module-metric"><strong>{data.metric}</strong><span>{data.metricLabel}</span><div className="metric-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
    </div>
    <div className="module-bottom"><span>END OF TRANSMISSION</span><span>NX / 20XX</span></div>
  </div>;
}

function TerminalContent({ onOpen }) {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState(["NX OS [Version 2.0.26]", "Type help to view available commands.", ""]);
  const run = e => {
    e.preventDefault();
    const value = command.trim().toLowerCase();
    if (!value) return;
    let response = "Command not found. Type help to see available commands.";
    if (value === "help") response = "help · about · projects · events · domains · team · contact · clear";
    else if (value === "clear") { setHistory([]); setCommand(""); return; }
    else if (["about","projects","events","domains","team","contact"].includes(value)) { onOpen(value); response = "Opening " + value + "..."; }
    else if (value === "whoami") response = "A curious mind exploring the next frontier.";
    setHistory(old => [...old, "> " + command, response, ""]);
    setCommand("");
  };
  return <div className="terminal-content"><div className="module-eyebrow">NX SHELL / INTERACTIVE</div>
    <div className="terminal-output">{history.map((line,i)=><div key={i}>{line || "\u00a0"}</div>)}</div>
    <form onSubmit={run} className="terminal-form"><span>guest@nx:~$</span><input value={command} onChange={e=>setCommand(e.target.value)} autoFocus placeholder="type a command..." aria-label="Terminal command"/></form>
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
      <span className="window-status">● SESSION ACTIVE</span>
    </header>
    <div className="window-body"><WindowContent id={id} onOpen={onOpen}/></div>
    <div className="window-resize-hint">NX / APP WINDOW</div>
  </motion.section>;
}

function Launchpad({ open, onClose, onOpen }) {
  return <AnimatePresence>{open && <motion.div className="launchpad-overlay" initial={{opacity:0,backdropFilter:"blur(0px)"}} animate={{opacity:1,backdropFilter:"blur(18px)"}} exit={{opacity:0}} onClick={onClose}>
    <motion.div className="launchpad" initial={{y:24,scale:.96}} animate={{y:0,scale:1}} exit={{y:18,scale:.97}} onClick={e=>e.stopPropagation()}>
      <div className="launchpad-head"><div><span className="module-eyebrow">APPLICATION GRID</span><h2>Launchpad<span>.</span></h2></div><button className="icon-button" onClick={onClose}><X size={18}/></button></div>
      <div className="launch-grid">{apps.map(app=>{const Icon=app.icon;return <button key={app.id} className="launch-item" onClick={()=>{onOpen(app.id);onClose();}}><span className={"app-icon "+app.color}><Icon size={23}/></span><strong>{app.name}</strong><small>{app.short}</small></button>;})}</div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

function App() {
  const [booting, setBooting] = useState(true);
  const [openWindows, setOpenWindows] = useState(["about"]);
  const [active, setActive] = useState("about");
  const [minimized, setMinimized] = useState([]);
  const [launchOpen, setLaunchOpen] = useState(false);
  const [clock, setClock] = useState("");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat([], {hour:"2-digit",minute:"2-digit"}).format(new Date()));
    update(); const timer=setInterval(update,10000); return ()=>clearInterval(timer);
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
    <div className="star-field" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i} style={{left:(i*37%97)+"%",top:(i*61%91)+"%",animationDelay:(i%8)*-.4+"s"}}/>)}</div>
    <header className="system-bar">
      <div className="system-left"><span className="system-logo">NX</span><strong>NEXUS</strong><span className="system-divider">/</span><span className="system-mode">PERSONAL DESKTOP ENVIRONMENT</span></div>
      <div className="system-right"><span className="system-live"><i/> SYSTEM ONLINE</span><Wifi size={14}/><Battery size={15}/><span className="clock">{clock}</span><button className="icon-button" onClick={()=>setSearchOpen(v=>!v)} aria-label="Search"><Search size={15}/></button></div>
    </header>

    <section className="desktop-content">
      <div className="desktop-copy">
        <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.25}} className="desktop-kicker"><span/> YOUR SPACE. YOUR NEXT MOVE.</motion.div>
        <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.35}}>Explore the<br/><em>unknown.</em></motion.h1>
        <motion.p initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.48}}>A digital playground for ideas, people and projects. Open an application to begin exploring.</motion.p>
        <motion.div className="desktop-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.6}}>
          <button className="primary-action" onClick={()=>setLaunchOpen(true)}><Grid3X3 size={15}/> OPEN LAUNCHPAD</button>
          <span className="key-hint"><Command size={12}/> CLICK AN ICON TO EXPLORE</span>
        </motion.div>
        <div className="desktop-meta"><span>BUILD / LEARN / EXPLORE</span><span>LATENCY 12MS <i/></span></div>
      </div>
      <PixelPlanet/>
    </section>

    <div className="desktop-shortcuts">{apps.slice(0,6).map(app=>{const Icon=app.icon;return <button key={app.id} className="shortcut" onDoubleClick={()=>openApp(app.id)} onClick={()=>setActive(app.id)}><span className={"shortcut-icon "+app.color}><Icon size={20}/></span><span>{app.name}</span></button>;})}</div>

    <AnimatePresence>{openWindows.filter(id=>!minimized.includes(id)).map(id=><AppWindow key={id} id={id} title={apps.find(a=>a.id===id)?.name || id} active={active===id} onClose={()=>closeApp(id)} onMinimize={()=>minimizeApp(id)} onFocus={()=>setActive(id)} onOpen={openApp}/>)}</AnimatePresence>

    <AnimatePresence>{searchOpen && <motion.div className="search-panel" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><div className="search-input"><Search size={16}/><input autoFocus placeholder="Search applications..." value={search} onChange={e=>setSearch(e.target.value)}/><button onClick={()=>{setSearchOpen(false);setSearch("");}}><X size={15}/></button></div><div className="search-results">{visibleApps.map(app=><button key={app.id} onClick={()=>{openApp(app.id);setSearchOpen(false);setSearch("");}}><app.icon size={16}/>{app.name}<ChevronRight size={14}/></button>)}</div></motion.div>}</AnimatePresence>

    <Launchpad open={launchOpen} onClose={()=>setLaunchOpen(false)} onOpen={openApp}/>

    <nav className="dock" aria-label="Application dock">
      <button className="dock-launch" onClick={()=>setLaunchOpen(v=>!v)} aria-label="Open launchpad"><Grid3X3 size={21}/></button>
      <span className="dock-separator"/>
      {apps.slice(0,7).map(app=>{const Icon=app.icon;const isOpen=openWindows.includes(app.id);return <button key={app.id} className={"dock-app "+(isOpen?"is-open":"")} onClick={()=>openApp(app.id)} title={app.name}><Icon size={22}/></button>;})}
      <span className="dock-separator"/>
      <button className="dock-settings" onClick={()=>openApp("files")} title="File system"><Settings2 size={19}/></button>
    </nav>

    <div className="desktop-corner"><span>NX_OS 2.0.26</span><span>© 20XX / CONCEPT BUILD</span></div>
    <AnimatePresence>{booting && <BootScreen onFinish={()=>setBooting(false)}/>}</AnimatePresence>
  </main>;
}

createRoot(document.getElementById("root")).render(<App />);
