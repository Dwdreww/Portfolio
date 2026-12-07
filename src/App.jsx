import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Menu, X, ArrowLeft } from 'lucide-react';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { EMAIL, PROFILE_IMAGE, projects, designWorks, skillGroups, socialLinks, projectCategories } from './portfolioData';

const navItems = [['Projects', '/projects'], ['Designs', '/designs'], ['About', '/about']];
const summaries = {
  'agri-vision': 'Image-based crop health analysis, from upload to detection.',
  'abot-kamay': 'A more accessible path to barangay PWD services.',
  chunky: 'Text and image analysis for harmful English-language content.',
  pawmatch: 'A frontend experience for browsing and matching with pets.',
};
function Arrow() { return <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />; }
function Action({ to, href, children, secondary = false, ...props }) {
  const className = `btn btn--${secondary ? 'secondary' : 'primary'}`;
  return to ? <Link to={to} className={className} {...props}>{children}<Arrow /></Link> : <a href={href} className={className} {...props}>{children}<Arrow /></a>;
}
function Outside({ href, children, className = 'link' }) { return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<Arrow /></a>; }
function Availability() { return <span className="availability"><span aria-hidden="true" />Open to opportunities</span>; }
function CopyEmail() {
  const [status, setStatus] = useState('');
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try { await navigator.clipboard.writeText(EMAIL); setStatus('Email copied'); }
    catch { setStatus('Copy unavailable. Use the email link to get in touch.'); }
    clearTimeout(timer.current); timer.current = setTimeout(() => setStatus(''), 3000);
  }
  return <div className="copy-control"><button className="btn btn--secondary" onClick={copy}>{status === 'Email copied' ? 'Email copied' : 'Copy email'}{status === 'Email copied' ? <Check size={17} /> : <Copy size={17} />}</button><span className="copy-status" role="status">{status}</span></div>;
}
function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef();
  const sheet = useRef();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sheet.current?.querySelector('a')?.focus();
    function key(event) {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      if (event.key === 'Tab') {
        const items = [toggle.current, ...sheet.current.querySelectorAll('a')];
        const first = items[0], last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', key); };
  }, [open]);
  function skip(event) { event.preventDefault(); const main = document.getElementById('main'); main.focus(); main.scrollIntoView(); }
  return <header className="nav"><div className="wrap nav__bar">
    <a className="skip-link" href="#main" onClick={skip}>Skip to content</a>
    <Link className="nav__logo" to="/" aria-label="Andrew Valenzuela home"><span>Andrew Valenzuela</span></Link>
    <nav className="desktop-links" aria-label="Main navigation">{navItems.map(([label, to]) => <NavLink key={to} to={to}>{label}</NavLink>)}</nav>
    <div className="nav-end"><Link className="nav-contact" to="/contact">Contact Andrew<Arrow /></Link><button ref={toggle} className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
    {open && <nav ref={sheet} className="mobile-sheet" id="mobile-navigation" aria-label="Mobile navigation"><Link to="/">Home<Arrow /></Link>{navItems.map(([label, to]) => <NavLink key={to} to={to}>{label}<Arrow /></NavLink>)}<Link to="/contact">Contact Andrew<Arrow /></Link><Availability /></nav>}
  </div></header>;
}
function Screenshot({ project, priority = false }) {
  return <img src={project.screenshot} srcSet={`${project.screenshotSmall} 800w, ${project.screenshot} 1440w`} sizes="(max-width: 639px) calc(100vw - 80px), (max-width: 1023px) calc(100vw - 144px), 600px" alt={`${project.title}: ${project.subtitle} interface`} width="1440" height="900" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} data-source="client" data-subject={project.title} />;
}
function Hero({ title, text, children, visual, className = '' }) {
  return <section className={`hero hero--split ${className}`} data-enter><div className="wrap"><div className="hero-text hero__grid"><div className="hero__text"><h1>{title}</h1><p className="hero__lead">{text}</p>{children}</div><div className="hero__media" data-enter-media>{visual}</div></div></div></section>;
}
function ProjectTile({ project }) {
  return <article className="project-tile card card--open"><div className="tile-heading"><div><h3><Link to={`/projects/${project.id}`}>{project.title}</Link></h3><p>{project.subtitle}</p></div><Link className="icon-link" to={`/projects/${project.id}`} aria-label={`View ${project.title} project details`}><Arrow /></Link></div><Link className={`tile-image m-zoom image-${project.id}`} to={`/projects/${project.id}`} tabIndex={-1} aria-hidden="true"><Screenshot project={project} /></Link></article>;
}
function Philosophy({ title = 'From interface to implementation.', text = 'I connect frontend flows, backend logic, and applied AI to build web systems people can use.', about = false }) {
  return <section className="section approach" data-moment="word-highlight"><div className="wrap"><h2>{title}</h2><div className="approach-grid"><div><p className="mo-wh__text">{text}</p><Action to={about ? '/projects' : '/about'} secondary>{about ? 'See the projects' : 'Meet Andrew'}</Action></div><div className="approach-details">{skillGroups.map(group => <div className="capability-row" key={group.title}><h3>{group.title}</h3><p>{group.tools.join(' · ')}</p></div>)}</div></div></div></section>;
}
function Home() {
  return <>
    <Hero className="home-hero" title={<>Full-stack web<br />developer.</>} text="I’m Andrew Valenzuela. I build web applications and applied AI tools, with a focus on how people use them." visual={<img className="portrait" src={PROFILE_IMAGE} alt="Andrew Valenzuela outdoors" width="900" height="1350" fetchPriority="high" data-source="client" data-subject="Andrew Valenzuela" />}>
      <div className="btn-row"><Action to="/projects">See the projects</Action><Action to="/about" secondary>Meet Andrew</Action></div>
      <div className="hero-note"><Availability /><span>Computer Science student · 4 deployed projects</span></div>
    </Hero>
    <section className="section selected-work"><div className="wrap"><div className="section-head"><h2>Selected work.</h2><Link className="link" to="/projects">See all projects<Arrow /></Link></div><div className="selected-grid">{projects.slice(0,2).map(project=><ProjectTile key={project.id} project={project}/>)}</div></div></section>
    <Philosophy title="Interfaces and the systems behind them." text="I connect interfaces, data, and applied AI. My projects include community services, crop health analysis, and language tools." />
  </>;
}
function ProjectSection({ project }) {
  return <section className={`section project-section image-${project.id}`} id={project.id}><div className="wrap"><div className="section-head"><h2>{project.title}</h2><span className="project-discipline">{project.categories.join(" / ")}</span></div><div className="project-editorial"><div className="project-copy"><h3>{project.subtitle}</h3><p>{project.summary}</p><dl className="project-facts"><div><dt>My contribution</dt><dd>{project.role}</dd></div><div><dt>Built with</dt><dd>{project.stack.join(' · ')}</dd></div></dl><Link className="link" to={`/projects/${project.id}`}>Read project details<Arrow /></Link><div className="project-links"><Outside href={project.demoUrl}>Open live demo</Outside><Outside href={project.repoUrl}>View source</Outside></div></div><Link className="project-frame m-zoom" to={`/projects/${project.id}`} aria-label={`Read about ${project.title}`}><Screenshot project={project} /></Link></div></div></section>;
}
function Projects() {
  const [category, setCategory] = useState('All');
  const visible = projects.filter(p => category === 'All' || p.categories.includes(category));
  return <>
    <section className="hero work-index" data-enter><div className="wrap">
      <div className="index-title"><h1>Selected<br />projects.</h1><p className="hero__lead">4 deployed projects. Web development, applied AI, and interface design, with working demos and source code.</p></div>
      <div className="filter-bar" role="group" aria-label="Filter projects by discipline">{projectCategories.map(item => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <p className="result-count" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
      <div className="work-rows">{visible.map(project => <Link key={project.id} to={`/projects/${project.id}`} className="work-row"><span>{project.title}</span><span>{project.subtitle}</span><span className="row-category">{project.categories[0]}</span><Arrow /></Link>)}</div>
    </div></section>
    <section className="section project-gallery" style={{'--h': visible.length > 2 ? 2 : 1}}><div className="wrap"><div className="section-head"><h2>The project collection.</h2><span className="collection-note">Open a project to review the work.</span></div><div className="selected-grid">{visible.map(project => <ProjectTile key={project.id} project={project} />)}</div></div></section>
    <Philosophy title="Development across disciplines." text="My projects connect browser interfaces to data and model workflows. Review the implementation behind each experience." />
  </>;
}
function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <><Hero className={`detail-hero image-${id}`} title={project.title} text={project.subtitle} visual={<div className="project-frame"><Screenshot project={project} priority /></div>}><p className="detail-summary">{summaries[id]}</p><div className="btn-row"><Action href={project.demoUrl} target="_blank" rel="noreferrer">Open live demo</Action><Action href={project.repoUrl} target="_blank" rel="noreferrer" secondary>View source</Action></div><Link className="back-link" to="/projects"><ArrowLeft size={17} />All projects</Link></Hero><section className="section detail-overview" data-moment="word-highlight"><div className="wrap"><h2>Inside the project.</h2><div className="detail-grid"><div><p className="mo-wh__text">{project.summary}</p><p className="detail-impact">{project.impact}</p></div><dl className="project-facts"><div><dt>My contribution</dt><dd>{project.role}</dd></div><div><dt>Disciplines</dt><dd>{project.categories.join(' · ')}</dd></div><div><dt>Technology</dt><dd>{project.stack.join(' · ')}</dd></div></dl></div><div className="next-project"><span>Next project</span><Link className="link" to={`/projects/${next.id}`}>{next.title}<Arrow /></Link></div></div></section></>;
}
function Designs() {
  const design = designWorks[0];
  return <><Hero className="design-hero" title={<>Interface<br />design studies.</>} text="A mobile shopping prototype made in Figma, with a focus on product presentation and the path through an interface." visual={<a className="design-art m-zoom" href={design.link} target="_blank" rel="noreferrer" aria-label="Open Nike app Figma prototype"><img src={design.image} alt="Nike mobile app prototype screens with product photography and shopping interface" width="1832" height="778" data-source="client" data-subject="Nike app prototype" /></a>}><p className="design-title">{design.title} <span>Figma · Mobile UI</span></p><div className="btn-row"><Action href={design.link} target="_blank" rel="noreferrer">Open Figma prototype</Action></div></Hero><Philosophy title="Design shaped by the flow." text="My next design studies will document the problem, wireframes, and screen decisions behind service platforms and dashboards." /></>;
}
function About() {
  return <><Hero className="about-hero" title={<>Andrew Valenzuela.<br />Developer & student.</>} text="I’m Andrew Valenzuela, a Computer Science student focused on full-stack development, applied AI, and interface design." visual={<img className="portrait" src={PROFILE_IMAGE} alt="Andrew Valenzuela outdoors" width="1536" height="2304" data-source="client" data-subject="Andrew Valenzuela" fetchPriority="high" />}><p className="about-intro">I turn requirements into working screens and connect them to the systems behind them.</p><div className="btn-row"><Action to="/projects">See the projects</Action><Action to="/contact" secondary>Contact Andrew</Action></div></Hero><Philosophy about title="A full-stack foundation." text="I learn by building complete projects: planning the interface, connecting the data, and making the result available for people to try." /></>;
}
function Contact() {
  return <><section className="hero contact-hero" data-enter><div className="wrap"><div className="contact-top"><h1>Let’s talk<br />about the work.</h1><div><Availability /><p className="hero__lead">Open to internships, junior developer roles, and collaborations. Share the role or project you have in mind.</p></div></div><div className="contact-body"><div><h2>Email Andrew.</h2><a className="email-address" href={`mailto:${EMAIL}`}>{EMAIL}<Arrow /></a><div className="btn-row"><Action href={`mailto:${EMAIL}`}>Send an email</Action><CopyEmail /></div></div><div className="social-rows"><Outside href={socialLinks.github} className="social-row"><span>GitHub<small>Projects and source code</small></span></Outside><Outside href={socialLinks.linkedin} className="social-row"><span>LinkedIn<small>Professional profile</small></span></Outside></div></div></div></section><Philosophy title="Work you can review." text="Start with a live demo, look through the implementation, and get in touch about where my development skills could support your team." about /></>;
}
function NotFound() { return <Hero title="Page not found." text="This page isn’t part of the portfolio. You can return to the projects or contact Andrew." visual={<img src={PROFILE_IMAGE} alt="Andrew Valenzuela" className="portrait" />}><div className="btn-row"><Action to="/projects">See the projects</Action></div></Hero>; }
function Footer() {
  const { pathname } = useLocation();
  return <footer className="closing"><div className="wrap"><div className="footer-main"><h2>{pathname === '/contact' ? <>Let’s talk<br />about your project.</> : <>A role or project<br />in mind?</>}</h2><div><Availability /><p>Full-stack development, applied AI,<br />and interface design.</p><Action href={`mailto:${EMAIL}`}>Contact Andrew</Action></div></div><div className="footer-bottom"><Link className="footer-name" to="/">Andrew Valenzuela<span>Computer Science student · Full-Stack Web Developer</span></Link><div><Outside href={socialLinks.github}>GitHub</Outside><Outside href={socialLinks.linkedin}>LinkedIn</Outside></div><span>© {new Date().getFullYear()} Andrew Valenzuela</span></div></div></footer>;
}
function Experience() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const name = projects.find(p => pathname === `/projects/${p.id}`)?.title || ({ '/': 'Full-Stack Web Developer', '/projects': 'Projects', '/designs': 'Design Work', '/about': 'About', '/contact': 'Contact' }[pathname] || 'Page not found');
    document.title = `${name} | Andrew Valenzuela`;
    window.dispatchEvent(new Event('portfolio:route'));
  }, [pathname]);
  return <><Navigation /><main id="main" tabIndex={-1} key={pathname}><Routes><Route path="/" element={<Home />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:id" element={<ProjectDetail />} /><Route path="/designs" element={<Designs />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer /></>;
}
export default function App() { return <HashRouter><Experience /></HashRouter>; }
