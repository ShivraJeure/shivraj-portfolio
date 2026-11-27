import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Download, ExternalLink, Github, Linkedin, Mail, Menu,
  MousePointer2, Sparkles, X, Zap, Layers3, MapPin, Phone, Send
} from "lucide-react";
import { profile, skills, projects, experience } from "./data/content";
import SectionHeading from "./components/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState("Frontend");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const nav = [["About", "#about"], ["Skills", "#skills"], ["Work", "#work"], ["Experience", "#experience"], ["Contact", "#contact"]];
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Shivraj Jeure home"><span className="brand-mark">SJ</span><span>shivraj<span className="muted">.dev</span></span></a>
      <nav className="desktop-nav">{nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}>{nav.map(([label,href]) => <a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</motion.nav>}</AnimatePresence>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.15}}><span className="pulse-dot"/> FRONTEND DEVELOPER <span className="availability-line"/></motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>Crafting digital<br/><span className="gradient-text">experiences</span><br/>that feel effortless<span className="accent-dot">.</span></motion.h1>
          <motion.p className="hero-intro" initial="hidden" animate="visible" variants={fadeUp} transition={{delay:.12}}>I'm <strong>Shivraj</strong> — a React.js developer with 4+ years of experience building responsive, data-rich interfaces for real-world products and enterprise applications.</motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp} transition={{delay:.22}}>
            <a className="button button-primary" href="#work">Explore my work <ArrowRight size={17}/></a>
            <a className="button button-quiet" href={profile.resume} download><Download size={17}/> Download resume</a>
          </motion.div>
          <motion.div className="hero-meta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}>
            <span><MapPin size={14}/> {profile.location}</span><span className="meta-divider"/><span><BriefcaseBusiness size={14}/> 4+ years experience</span>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.92,y:20}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.8,delay:.2}}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="photo-frame"><img src="/assets/shivraj-jeure.png" alt="Shivraj Jeure, Frontend Developer"/></div>
          <div className="float-card float-code"><span className="float-icon"><Code2 size={17}/></span><span><b>React.js</b><small>Building interfaces</small></span></div>
          <div className="float-card float-years"><Sparkles size={16}/><span><b>4+ years</b><small>Making an impact</small></span></div>
          <div className="visual-caption"><span className="caption-line"/> DESIGN MINDED. ENGINEERING FOCUSED.</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="stats-strip section-wrap">
        {[["4+","Years at TCS"],["15+","Features & releases"],["40+","Agile sprints"],["~40%","Faster UI rendering"]].map(([n,l],i)=><motion.div className="stat" key={l} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:i*.08}}><strong>{n}</strong><span>{l}</span></motion.div>)}
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading eyebrow="A LITTLE INTRODUCTION" title={<>Developer by craft.<br/><span className="gradient-text">Problem solver by nature.</span></>} />
        <div className="about-grid">
          <div className="about-lead"><p className="large-copy">I turn complex requirements into <span className="text-lilac">clear, useful and polished interfaces.</span></p><p>My work sits at the intersection of thoughtful UI development, reliable state management and performance. At TCS, I've contributed to enterprise banking experiences where clarity, consistency and responsiveness matter.</p><a className="text-link" href="#experience">More about my journey <ArrowUpRight size={16}/></a></div>
          <div className="about-note"><div className="note-icon"><Layers3 size={20}/></div><span className="eyebrow">HOW I WORK</span><h3>From first component to final polish.</h3><p>I enjoy collaborating with product, QA and backend teams, taking ownership of features and improving the details that make everyday workflows smoother.</p><div className="note-tags"><span>Clean architecture</span><span>Performance</span><span>Collaboration</span></div></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading eyebrow="MY TOOLKIT" title={<>Tools I use to <span className="gradient-text">build better.</span></>} text="A practical toolkit for creating maintainable, performant and responsive web applications."/>
        <div className="skills-layout">
          <div className="skill-tabs">{skills.map(s=><button key={s.group} className={activeSkill===s.group?"skill-tab active":"skill-tab"} onClick={()=>setActiveSkill(s.group)}>{s.group}<ArrowUpRight size={15}/></button>)}</div>
          <div className="skill-panel"><div className="panel-top"><span>SKILL SET / 0{skills.findIndex(s=>s.group===activeSkill)+1}</span><MousePointer2 size={16}/></div><div className="skill-chips">{skills.find(s=>s.group===activeSkill).items.map((item,i)=><motion.span key={item} className="skill-chip" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.045}}>{item}</motion.span>)}</div><p className="panel-hint">Select a category to explore the toolkit.</p></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="work">
        <div className="work-heading"><SectionHeading eyebrow="SELECTED PROJECTS" title={<>A few things I've <span className="gradient-text">put into motion.</span></>} text="Personal builds where I explore product thinking, frontend architecture and practical user experiences."/></div>
        <div className="project-grid">{projects.map((project,i)=><motion.article className={`project-card ${project.featured?"project-featured":""}`} key={project.name} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} variants={fadeUp} transition={{delay:i*.12}}>
          <button className="project-visual" onClick={()=>setSelectedProject(project)} aria-label={`View ${project.name} details`}>
            {project.image ? <img src={project.image} alt={`${project.name} analytics dashboard screenshot`}/> : <div className="wealth-art"><div className="wealth-top"><span>WEALTH HORIZON</span><span>◒</span></div><div className="wealth-balance"><small>PORTFOLIO OVERVIEW</small><strong>₹ 12,84,500</strong><div className="wealth-chart"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div><div className="wealth-bottom"><span>ASSETS</span><span>TRANSACTIONS</span><span>INSIGHTS</span></div></div>}
            <span className="view-overlay">Explore project <ArrowUpRight size={17}/></span>
          </button>
          <div className="project-info"><div className="project-title-row"><div><span className="eyebrow">{project.category}</span><h3>{project.name}</h3></div><button className="round-arrow" onClick={()=>setSelectedProject(project)} aria-label={`Open ${project.name}`}><ArrowUpRight size={19}/></button></div><p>{project.description}</p><div className="tag-row">{project.stack.map(t=><span key={t}>{t}</span>)}</div><div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14}/></a><a href={project.code} target="_blank" rel="noreferrer">Source code <Github size={14}/></a></div></div>
        </motion.article>)}</div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading eyebrow="THE JOURNEY" title={<>Experience that <span className="gradient-text">ships.</span></>} text="Learning, collaborating and delivering in a real enterprise environment."/>
        <div className="timeline">{experience.map((job)=><div className="timeline-item" key={job.company}><div className="timeline-marker"><span/></div><div className="timeline-card"><div className="timeline-head"><div><span className="eyebrow">{job.period}</span><h3>{job.role}</h3><h4>{job.company}</h4></div><span className="location-label"><MapPin size={13}/>{job.location}</span></div><ul>{job.points.map(p=><li key={p}>{p}</li>)}</ul></div></div>)}</div>
        <div className="education-card"><div className="education-icon"><BriefcaseBusiness size={19}/></div><div><span className="eyebrow">EDUCATION · 2018 — 2022</span><h3>B.Tech, Electronics & Telecommunication Engineering</h3><p>Walchand Institute of Technology, Solapur</p></div></div>
      </section>

      <section className="section-wrap section-block contact-section" id="contact">
        <div className="contact-card"><div className="contact-orb"/><span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let's build something<br/><span className="gradient-text">meaningful together.</span></h2><p>I'm always happy to connect about frontend engineering, interesting products and opportunities to create great user experiences.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}><Mail size={17}/> Get in touch <ArrowUpRight size={16}/></a><button className="button button-outline" onClick={copyEmail}>{copied?<Check size={16}/>:<Send size={16}/>} {copied?"Email copied":"Copy email"}</button></div><div className="social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href={`tel:${profile.phone.replaceAll(" ","")}`}><Phone size={16}/> {profile.phone}</a></div></div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">SJ</span><span>shivraj<span className="muted">.dev</span></span></a><span>Designed & built with care by Shivraj Jeure.</span><a href="#home">Back to top ↑</a></footer>

    <AnimatePresence>{selectedProject && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelectedProject(null)}><motion.div className="project-modal" initial={{opacity:0,y:24,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:18}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedProject(null)} aria-label="Close project details"><X/></button><span className="eyebrow">PROJECT DETAILS</span><h2>{selectedProject.name}</h2><p>{selectedProject.description}</p><h4>Highlights</h4><ul>{selectedProject.details.map(d=><li key={d}>{d}</li>)}</ul><div className="tag-row">{selectedProject.stack.map(t=><span key={t}>{t}</span>)}</div><div className="modal-actions"><a className="button button-primary" href={selectedProject.live} target="_blank" rel="noreferrer">Open live project <ExternalLink size={15}/></a><a className="button button-outline" href={selectedProject.code} target="_blank" rel="noreferrer">View source <Github size={15}/></a></div></motion.div></motion.div>}</AnimatePresence>
    <a className="floating-mail" href={`mailto:${profile.email}`} aria-label="Email Shivraj"><Mail size={19}/></a>
  </div>;
}

export default App;
