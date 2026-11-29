import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, ArrowDown, Github, Mail, Menu, X, Code2, Server, Database, Terminal, GraduationCap, MapPin, Send, ExternalLink, CheckCircle2, Sparkles } from "lucide-react";
import "./styles.css";

const fallbackProjects = [
  { id:"shopme", name:"ShopMe", type:"E-commerce web application", description:"A responsive shopping experience with reusable React components, product browsing and a clean, intuitive interface.", stack:["React.js","Vite","JavaScript","CSS"], live:"https://shopme-ecommerce.vercel.app/", github:"https://github.com/headmare7/shopme-ecommerce", accent:"mint", number:"01" },
  { id:"newshub", name:"NewsHub", type:"Real-time news application", description:"A news discovery app with live API fetching, category filters and keyword search, built with asynchronous JavaScript.", stack:["HTML","CSS","JavaScript","NewsAPI"], live:"", github:"https://github.com/headmare7/real-time-news-app", accent:"violet", number:"02" }
];
const skillGroups = [
  { icon:Code2, title:"Frontend", items:["React.js","JavaScript","HTML5","CSS3","Tailwind CSS"] },
  { icon:Server, title:"Backend", items:["Node.js","Express.js","REST APIs"] },
  { icon:Database, title:"Database", items:["MongoDB","SQL"] },
  { icon:Terminal, title:"Programming & tools", items:["C++","Python","Git","GitHub","Vite","VS Code"] }
];

function App() {
  const [projects,setProjects] = useState(fallbackProjects);
  const [menuOpen,setMenuOpen] = useState(false);
  const [form,setForm] = useState({name:"",email:"",subject:"",message:"",website:""});
  const [sending,setSending] = useState(false);
  const [feedback,setFeedback] = useState({type:"",text:""});
  useEffect(() => { fetch("/api/projects").then(r => r.ok ? r.json() : null).then(d => { if (d && d.projects) setProjects(d.projects); }).catch(() => {}); }, []);
  const update = e => setForm(p => ({...p,[e.target.name]:e.target.value}));
  async function submit(e) {
    e.preventDefault(); setSending(true); setFeedback({type:"",text:""});
    try {
      const r = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Unable to send right now.");
      setFeedback({type:"success",text:d.message || "Message received. Thank you!"});
      setForm({name:"",email:"",subject:"",message:"",website:""});
    } catch (err) {
      setFeedback({type:"error",text:err.message + " You can contact me directly at ankit7nce@gmail.com."});
    } finally { setSending(false); }
  }
  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A.</span><span>ANKIT KUMAR<small>DEVELOPER PORTFOLIO</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>{[["About","#about"],["Experience","#experience"],["Projects","#projects"],["Skills","#skills"],["Education","#education"],["Contact","#contact"]].map(([t,h]) => <a key={t} href={h} onClick={closeMenu}>{t}</a>)}<a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>
    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="dot"/> OPEN TO ENTRY-LEVEL OPPORTUNITIES</p>
          <p className="hello">Hello, I'm</p><h1>Ankit <span>Kumar.</span></h1>
          <h2>I build for the <em>web.</em></h2>
          <p className="hero-text">A developer with a Mechanical Engineering background and a passion for software. I enjoy turning ideas into clean, responsive web experiences and learning how the systems behind them work.</p>
          <div className="actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Get in touch <ArrowDown size={15}/></a></div>
          <div className="socials"><a href="https://github.com/headmare7" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="mailto:ankit7nce@gmail.com" aria-label="Email"><Mail/></a><span/> INDIA · AVAILABLE FOR OPPORTUNITIES</div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="code-card"><div className="code-top"><span>● ● ●</span><span>developer.js</span><span>↗</span></div>
            <pre><b>const</b> developer = {"{"}<br/>  name: <i>'Ankit Kumar'</i>,<br/>  background: <i>'Mechanical Eng.'</i>,<br/>  focus: <i>'Full Stack Web'</i>,<br/>  tools: [<i>'React'</i>, <i>'Node.js'</i>],<br/>  learning: <i>'Every day'</i>,<br/>  available: <strong>true</strong><br/>{"}"};</pre>
            <div className="code-bottom"><span><i/> Ready to build</span><span>JS · UTF-8</span></div>
          </div>
          <div className="float-tag tag-top"><Sparkles size={15}/> Always learning</div><div className="float-tag tag-bottom">{"{ }"} &nbsp; Turning ideas into code</div>
        </div>
        <a className="scroll" href="#about">SCROLL TO EXPLORE ↓</a>
      </section>

      <section className="section wrap" id="about"><div className="section-label">01 / ABOUT</div><div className="two-col"><h2 className="heading">Curious mind.<br/><span>Practical builder.</span></h2><div className="copy"><p className="lead">I'm a developer with a Mechanical Engineering background and a growing passion for software engineering.</p><p>My journey has taken me from engineering fundamentals to building web applications. I enjoy understanding how things work, breaking problems into smaller steps, and creating experiences that are straightforward to use.</p><p>Teaching cyber safety and IT skills has also strengthened the way I explain technical ideas clearly and patiently.</p><div className="facts"><div><b>02</b><small>Featured projects</small></div><div><b>MERN</b><small>Learning & building</small></div><div><b>∞</b><small>Curiosity to learn</small></div></div></div></div></section>

      <section className="section section-alt wrap" id="experience"><div className="section-label">02 / EXPERIENCE</div><div className="section-intro"><h2 className="heading">Where I've <span>contributed.</span></h2><p>Experiences that shaped how I think, communicate and solve problems.</p></div>
        <div className="timeline"><article className="job"><time>DEC 2025 — MAR 2026</time><div><div className="job-head"><h3>Multi Skill Foundation Course Trainer</h3><small>01</small></div><p className="role">Cyber Safety & IT Skills · Jawahar Navodaya Vidyalaya</p><p>Delivered interactive sessions on cyber safety, digital awareness and IT fundamentals, translating technical concepts into practical guidance for non-technical learners.</p><div className="tags"><span>Communication</span><span>Cyber Safety</span><span>IT Fundamentals</span></div><p className="place"><MapPin size={13}/> Nayagarh, Odisha</p></div></article>
        <article className="job"><time>NOV 2025 — DEC 2025</time><div><div className="job-head"><h3>Indian Knowledge System Trainer</h3><small>02</small></div><p className="role">Mathematics & Logical Thinking · Jawahar Navodaya Vidyalaya</p><p>Guided students through mathematics and logical reasoning exercises, simplifying concepts and supporting analytical thinking and problem-solving.</p><div className="tags"><span>Logical Reasoning</span><span>Mentoring</span><span>Problem Solving</span></div><p className="place"><MapPin size={13}/> Korea, Chhattisgarh</p></div></article></div>
      </section>

      <section className="section wrap" id="projects"><div className="section-label">03 / SELECTED WORK</div><div className="section-intro"><h2 className="heading">Things I've <span>built.</span></h2><p>A selection of projects where ideas meet implementation.</p></div><div className="project-grid">{projects.map(p => <article className={"project " + p.accent} key={p.id}><div className="project-art"><div className="art-top"><span>PROJECT / {p.number}</span><ArrowUpRight/></div><div className="art-symbol">{p.id === "shopme" ? "S." : "N H"}</div><div className="art-bottom"><span>{p.type.toUpperCase()}</span><span>ANKIT KUMAR</span></div></div><div className="project-body"><p className="project-type">{p.type}</p><div className="project-title"><h3>{p.name}</h3><b>{p.number}</b></div><p>{p.description}</p><div className="stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-links">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14}/></a>}{p.github && <a href={p.github} target="_blank" rel="noreferrer">Source code <Github size={14}/></a>}</div></div></article>)}</div></section>

      <section className="section section-alt wrap" id="skills"><div className="section-label">04 / TOOLKIT</div><div className="section-intro"><h2 className="heading">My technical <span>toolkit.</span></h2><p>Tools and technologies I use to bring ideas to life.</p></div><div className="skills">{skillGroups.map((g,i) => <article className="skill" key={g.title}><div className="skill-top"><g.icon/><small>0{i+1}</small></div><h3>{g.title}</h3><div>{g.items.map(x => <span key={x}>{x}</span>)}</div></article>)}</div><div className="learning"><Sparkles size={17}/><p><b>Currently sharpening:</b> Backend development, database design, API development and problem-solving with C++.</p></div></section>

      <section className="section wrap" id="education"><div className="section-label">05 / EDUCATION</div><div className="education"><div className="edu-icon"><GraduationCap/></div><div className="edu-copy"><small>2021 — 2025</small><h3>Bachelor of Technology</h3><p>Mechanical Engineering</p><span>Nalanda College of Engineering · Bihar, India</span></div><div className="cgpa"><small>CGPA</small><b>7.08 <i>/ 10</i></b></div></div><div className="certs"><h3>Certifications & training</h3><div><p>Python Programming <small>IIIT Allahabad · 8-week virtual internship</small></p><time>AUG — SEP 2023</time></div><div><p>Web Development <small>LearnSmasher Edutech LLP · 8-week virtual internship</small></p><time>FEB — APR 2024</time></div></div></section>

      <section className="section wrap contact" id="contact"><div className="section-label">06 / CONTACT</div><div className="contact-grid"><div><p className="eyebrow">HAVE AN OPPORTUNITY OR A PROJECT?</p><h2 className="heading">Let's make<br/><span>something useful.</span></h2><p className="contact-desc">I'm open to entry-level software development opportunities, collaborations and conversations about building for the web.</p><a className="email" href="mailto:ankit7nce@gmail.com"><Mail/> ankit7nce@gmail.com <ArrowUpRight/></a><a className="github-link" href="https://github.com/headmare7" target="_blank" rel="noreferrer"><Github/> GitHub profile <ArrowUpRight/></a></div>
        <form className="contact-form" onSubmit={submit}><div className="form-top"><b>WRITE A MESSAGE</b><small>* REQUIRED</small></div><div className="form-row"><label>Your name *<input name="name" value={form.name} onChange={update} minLength="2" maxLength="80" placeholder="Your name" required/></label><label>Email address *<input name="email" type="email" value={form.email} onChange={update} maxLength="160" placeholder="you@example.com" required/></label></div><label>Subject<input name="subject" value={form.subject} onChange={update} maxLength="120" placeholder="What would you like to discuss?"/></label><label>Your message *<textarea name="message" value={form.message} onChange={update} minLength="10" maxLength="3000" rows="5" placeholder="Tell me a little about it..." required/></label><div className="hidden-field" aria-hidden="true"><input name="website" value={form.website} onChange={update} tabIndex="-1" autoComplete="off"/></div><div className="form-bottom"><small>I'll get back to you as soon as I can.</small><button className="btn primary" disabled={sending}>{sending ? "Sending..." : "Send message"} <Send size={15}/></button></div>{feedback.text && <p className={"feedback " + feedback.type} role="status">{feedback.type === "success" && <CheckCircle2 size={16}/>} {feedback.text}</p>}</form>
      </div></section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">A.</span><span>ANKIT KUMAR<small>BUILD WITH INTENT.</small></span></a><small>© {new Date().getFullYear()} Ankit Kumar. Crafted with care.</small><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}
createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
