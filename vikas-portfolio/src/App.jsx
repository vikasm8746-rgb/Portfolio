import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Download, ExternalLink, GraduationCap, Mail, MapPin, Menu, Phone, X, Award, Database, Server, Monitor, GitBranch, Eye } from 'lucide-react';

const profile = {
  name: 'Vikas M',
  email: 'vikasm8746@gmail.com',
  phone: '+91 8746003766',
  location: 'Bengaluru, Karnataka, India',
  linkedin: 'https://www.linkedin.com/in/vikas-m-0851183a5/',
  github: 'https://github.com/vikasm8746-rgb',
  resume: '/assets/Vikas_CV.pdf'
};

const projects = [
  {
    number: '01', name: 'Bank Management System',
    summary: 'A banking application supporting customer registration, account operations, fund transfers and transaction history.',
    stack: ['Java', 'Spring Boot', 'React', 'MySQL'],
    points: ['Savings and current account management', 'Deposits, withdrawals and fund transfers', 'JWT authentication and role-based authorization', 'BCrypt password hashing and secured REST APIs'],
    repo: 'https://github.com/vikasm8746-rgb/bank_management',
    type: 'Full-stack application', icon: 'bank'
  },
  {
    number: '02', name: 'Employee Management System',
    summary: 'An employee and department management application with search, pagination, dashboard statistics and salary records.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JavaScript'],
    points: ['Employee and department management', 'Search, pagination and dashboard statistics', 'Salary record management', 'JWT authentication with Spring Data JPA and Hibernate'],
    repo: 'https://github.com/vikasm8746-rgb/emp_management',
    type: 'Backend-focused application', icon: 'people'
  },
  {
    number: '03', name: 'Civic Issue Reporting & Resolution',
    summary: 'A civic complaint management application with dedicated citizen, department staff and administrator portals.',
    stack: ['Java', 'Servlets', 'JSP', 'JDBC', 'MySQL', 'React'],
    points: ['Complaint registration and tracking', 'Five-stage complaint resolution workflow', 'Separate citizen, staff and administrator portals', 'PreparedStatement queries and session-based access control'],
    repo: 'https://github.com/vikasm8746-rgb/CIVIC',
    type: 'Web application', icon: 'civic'
  }
];

const certificates = [
  { name: 'Java (Basic)', issuer: 'HackerRank', date: '23 November 2026', image: '/assets/java-basic.webp', id: '1E06424B193A' },
  { name: 'SQL (Intermediate)', issuer: 'HackerRank', date: '23 November 2026', image: '/assets/sql-intermediate.webp', id: 'EE6E3C6C23FF' },
  { name: 'Learn JavaScript | Codecademy', issuer: 'IBM SkillsBuild', date: '26 November 2026', image: '/assets/javascript-certificate.webp', detail: '30 learning hours', id: 'URL-4FF4AA6A2C77' }
];

const skills = [
  { title: 'Programming', icon: Code2, items: ['Java', 'JavaScript'] },
  { title: 'Backend & Java', icon: Server, items: ['Core Java', 'OOP', 'JDBC', 'JSP', 'Java Servlets', 'Spring Boot', 'REST APIs'] },
  { title: 'Frontend', icon: Monitor, items: ['HTML5', 'CSS3', 'JavaScript', 'React'] },
  { title: 'Database & Tools', icon: Database, items: ['MySQL', 'Git', 'GitHub'] }
];

const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Presidency University, Bengaluru', period: '2025 – 2027', result: 'CGPA: 7.55', current: true },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'National Institute of Engineering, Mysuru', period: 'Graduated 2025', result: 'CGPA: 7.4' },
  { degree: 'Pre-University Course · Commerce (EBACS)', school: 'Nagarathnamma PU College', period: 'Completed', result: '79%' },
  { degree: 'SSLC', school: 'Nagarathnamma School', period: 'Completed', result: '72%' }
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCert, setActiveCert] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formError, setFormError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const close = e => { if (e.key === 'Escape') setActiveCert(null); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const nav = [['About','about'],['Education','education'],['Skills','skills'],['Projects','projects'],['Certifications','certifications'],['Contact','contact']];
  const handleSubmit = e => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setFormError('Please complete all fields before sending.'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError('Please enter a valid email address.'); return;
    }
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const url = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setSent(true);
  };

  return <>
    <header className="header">
      <div className="nav-wrap">
        <a className="brand" href="#home" aria-label="Vikas M home"><span className="brand-mark">V</span><span>VIKAS<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-resume" href={profile.resume} download>Resume <Download size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="availability-dot"/> OPEN TO INTERNSHIP OPPORTUNITIES</div>
          <p className="hero-intro">Hello, I'm</p>
          <h1>Vikas <span>M.</span></h1>
          <h2>Java Developer <i>&</i> Software Developer Intern</h2>
          <p className="hero-description">MCA student with a foundation in Java, backend development and web technologies. I enjoy building practical applications, learning modern development practices and solving problems through code.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore Projects <ArrowRight size={17}/></a>
            <a className="button secondary" href={profile.resume} download><Download size={17}/> Download CV</a>
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={17}/> GitHub <ArrowUpRight size={13}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={17}/> LinkedIn <ArrowUpRight size={13}/></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="photo-backdrop"/>
          <div className="photo-frame"><img src="/assets/profile.webp" alt="Professional portrait of Vikas M"/></div>
          <div className="floating-card"><span className="float-icon"><Code2 size={19}/></span><span><b>Building with Java</b><small>Learning · Developing · Improving</small></span></div>
          <div className="hero-stamp"><span>MCA</span><b>2027</b></div>
        </div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="about section-pad" id="about">
        <div className="container">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Focused on building useful software." text="A quick introduction to my background, interests and what I bring to a development team."/>
          <div className="about-grid">
            <div className="about-main"><div className="about-number">01 / ABOUT</div><h3>Curious developer.<br/><span>Consistent learner.</span></h3><p>I am currently pursuing a Master of Computer Applications at Presidency University, Bengaluru. My technical foundation includes Core Java, object-oriented programming, SQL and backend application development.</p><p>Through academic projects, I have worked with Spring Boot, REST APIs, MySQL, JDBC and React. I am looking for an opportunity to contribute to real-world software development while strengthening my engineering skills.</p><a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16}/></a></div>
            <div className="about-facts">
              <div className="fact"><span className="fact-icon"><GraduationCap/></span><div><small>EDUCATION</small><b>MCA · 3rd Semester</b><span>Presidency University</span></div></div>
              <div className="fact"><span className="fact-icon"><BriefcaseBusiness/></span><div><small>CAREER INTEREST</small><b>Software Development</b><span>Java Developer Intern roles</span></div></div>
              <div className="fact"><span className="fact-icon"><MapPin/></span><div><small>LOCATION</small><b>Bengaluru, India</b><span>Open to internship opportunities</span></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="education section-pad" id="education">
        <div className="container">
          <SectionHeading eyebrow="ACADEMIC BACKGROUND" title="Education" text="My academic journey and qualifications."/>
          <div className="timeline">{education.map((item,i)=><div className="timeline-item" key={item.degree}><div className="timeline-marker">{String(i+1).padStart(2,'0')}</div><div className="timeline-card"><div className="timeline-top"><div><h3>{item.degree}</h3><p>{item.school}</p></div>{item.current && <span className="current-tag">CURRENT</span>}</div><div className="timeline-bottom"><span>{item.period}</span><b>{item.result}</b></div></div></div>)}</div>
        </div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="container">
          <SectionHeading eyebrow="MY TOOLKIT" title="Technical skills" text="Technologies and concepts I have studied and used in my projects."/>
          <div className="skills-grid">{skills.map((group,i)=>{const Icon=group.icon;return <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-icon"><Icon size={21}/></span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article>})}</div>
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="container">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects I've worked on." text="A selection of academic and personal development projects. Explore the source code on GitHub."/>
          <div className="project-list">{projects.map((project,i)=><motion.article className="project-card" key={project.name} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,delay:i*.08}}>
            <div className="project-visual"><div className={`project-art art-${project.icon}`}><div className="art-window"><div className="art-window-bar"><i/><i/><i/></div><div className="art-lines"><span/><span/><span/></div><div className="art-blocks"><i/><i/><i/></div></div><span className="project-art-label">{project.type}</span></div><span className="project-number">{project.number}</span></div>
            <div className="project-content"><div className="project-kicker">FEATURED PROJECT · {project.number}</div><h3>{project.name}</h3><p>{project.summary}</p><ul>{project.points.map(point=><li key={point}>{point}</li>)}</ul><div className="project-stack">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.repo} target="_blank" rel="noreferrer">View source code <GitBranch size={16}/><ArrowUpRight size={15}/></a></div>
          </motion.article>)}</div>
          <p className="project-note">Live demonstrations are not currently available. The source-code links above lead to the respective GitHub repositories.</p>
        </div>
      </section>

      <section className="certifications section-pad" id="certifications">
        <div className="container">
          <SectionHeading eyebrow="CONTINUOUS LEARNING" title="Certifications" text="Selected learning milestones and skill assessments."/>
          <div className="cert-grid">{certificates.map((cert,i)=><article className="cert-card" key={cert.name}><button className="cert-image" onClick={()=>setActiveCert(cert)} aria-label={`View ${cert.name} certificate`}><img src={cert.image} alt={`${cert.issuer} ${cert.name} certificate`}/><span><Eye size={16}/> View certificate</span></button><div className="cert-info"><div className="cert-issuer"><Award size={15}/>{cert.issuer}</div><h3>{cert.name}</h3><p>{cert.date}{cert.detail ? ` · ${cert.detail}` : ''}</p><button className="cert-view" onClick={()=>setActiveCert(cert)}>View certificate <ArrowUpRight size={15}/></button></div></article>)}</div>
          <p className="cert-note">Certificate images are provided for viewing. External verification links have not been supplied.</p>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="container">
          <SectionHeading eyebrow="GET IN TOUCH" title="Let's talk about opportunities." text="Have an internship opportunity or want to discuss a project? Feel free to reach out."/>
          <div className="contact-grid">
            <div className="contact-details"><h3>Contact information</h3><p>I am interested in Java Developer Intern and Software Developer Intern opportunities.</p>
              <a className="contact-row" href={`mailto:${profile.email}`}><span><Mail/></span><div><small>EMAIL</small><b>{profile.email}</b></div><ArrowUpRight size={16}/></a>
              <a className="contact-row" href="tel:+918746003766"><span><Phone/></span><div><small>PHONE</small><b>{profile.phone}</b></div><ArrowUpRight size={16}/></a>
              <div className="contact-row"><span><MapPin/></span><div><small>LOCATION</small><b>{profile.location}</b></div></div>
              <div className="contact-social"><a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={18}/> LinkedIn <ArrowUpRight size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={18}/> GitHub <ArrowUpRight size={14}/></a></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}><h3>Send a message</h3><div className="form-row"><label>Your name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div><label>Subject<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="What is this regarding?"/></label><label>Message<textarea rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message..."/></label>{formError && <p className="form-error">{formError}</p>}{sent && <p className="form-success">Your email app should open with the message prepared. Send it there to complete delivery.</p>}<button className="button primary form-submit" type="submit">Prepare email <ArrowUpRight size={17}/></button><small className="form-hint">This form opens your default email application; it does not send messages through this website.</small></form>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="container footer-inner"><a className="brand footer-brand" href="#home"><span className="brand-mark">V</span><span>VIKAS<span className="brand-dot">.</span></span></a><p>Designed and developed with care by Vikas M.</p><span>© {new Date().getFullYear()} Vikas M. All rights reserved.</span><a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight size={18}/></a></div></footer>

    <AnimatePresence>{activeCert && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActiveCert(null)}><motion.div className="certificate-modal" initial={{scale:.94,y:15}} animate={{scale:1,y:0}} exit={{scale:.96,y:10}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActiveCert(null)} aria-label="Close certificate"><X/></button><img src={activeCert.image} alt={`${activeCert.name} certificate full view`}/><div className="modal-caption"><b>{activeCert.issuer} · {activeCert.name}</b><span>{activeCert.date} · ID: {activeCert.id}</span></div></motion.div></motion.div>}</AnimatePresence>
  </>;
}

export default App;
