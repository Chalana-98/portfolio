import Image from "next/image";
import {
  FiArrowDown, FiArrowUp, FiArrowUpRight, FiCpu, FiGithub, FiLinkedin, FiMapPin,
} from "react-icons/fi";
import { SiGithubactions, SiKubernetes } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { email, github, linkedin, projects, resume } from "./constants";

function Portrait() {
  return (
    <div className="portrait">
      <div className="sun">
        <Image src="/chalana.png" width={384} height={450} alt="Chalana Shehara" priority unoptimized />
      </div>
      <svg className="spark" viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 0v80M0 40h80M12 12l56 56M12 68l56-56" stroke="currentColor" strokeWidth="10" />
      </svg>
      <span className="location"><FiMapPin aria-hidden /> Kandy, Sri Lanka</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header id="top">
        <a className="brand" href="#top" aria-label="Chalana Shehara home">
          <svg width="36" height="32" viewBox="0 0 36 32" aria-hidden="true">
            <path fill="currentColor" d="M0 28 12 4h8L8 28zm12 0L24 4h8L20 28z"/>
            <circle fill="var(--accent)" cx="30" cy="24" r="4.5"/>
          </svg>
          Chalana
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href={resume}>Resume <FiArrowUpRight aria-hidden /></a>
        </nav>
        <a className="button" href="#contact">Let’s talk <FiArrowUpRight aria-hidden /></a>
      </header>
      <main>
        <section className="hero" aria-labelledby="name">
          <div>
            <p className="eyebrow">Software Engineer · AI &amp; ML</p>
            <h1 id="name">Chalana<br />Shehara<span>.</span></h1>
            <p className="intro">I build web apps and AI agents that help teams search documents, classify text and automate repetitive work. I use Azure and Kubernetes to run applications in the cloud.</p>
            <div className="actions">
              <a className="button" href="#work">View my work <FiArrowDown aria-hidden /></a>
              <a className="social" href={github} aria-label="GitHub"><FiGithub /></a>
              <a className="social" href={linkedin} aria-label="LinkedIn"><FiLinkedin /></a>
            </div>
          </div>
          <Portrait />
        </section>

        <section id="work">
          <div className="section-head">
            <h2>Selected work<span>.</span></h2>
            <a href={github}>More on GitHub <FiArrowUpRight aria-hidden /></a>
          </div>
          <div className="grid">
            {projects.map(project => (
              <article key={project.title}>
                <a className="project" href={project.url}>
                  <div className="preview">
                    <Image src={project.image} alt={project.alt} width={1280} height={800} unoptimized />
                  </div>
                  <h3>{project.title} <FiArrowUpRight aria-hidden /></h3>
                  <p>{project.description}</p>
                  <span className="destination">{project.action}</span>
                </a>
                <ul>{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="grid">
          <div>
            <h2>About me<span>.</span></h2>
            <h3 className="skills-title">AI &amp; machine learning</h3>
            <ul aria-label="AI and machine learning skills">
              <li><FiCpu aria-hidden /> Agentic AI</li>
              <li>Microsoft Agent Framework</li>
              <li>LangChain</li>
              <li>Natural language processing</li><li>Semantic search</li>
              <li>Text classification</li>
            </ul>
            <h3 className="skills-title">Cloud &amp; DevOps</h3>
            <ul aria-label="Cloud and DevOps skills">
              <li><VscAzure color="#0078d4" aria-hidden /> Microsoft Azure</li>
              <li><SiKubernetes color="#326ce5" aria-hidden /> Kubernetes</li>
              <li><SiGithubactions color="#2088ff" aria-hidden /> GitHub Actions</li>
              <li>CI/CD</li>
              <li>Azure Synapse</li>
            </ul>
          </div>
          <div>
            <p>I’m a Software Engineer at Expernetic in Sri Lanka. I’ve been building software for 5 years, including 2+ years of professional experience working with React, .NET APIs and cloud deployments.</p>
            <p>I also build Azure Synapse pipelines to keep business data in sync and develop AI workflows with LangChain and Microsoft Agent Framework.</p>
            <a href={resume}>View Resume <FiArrowUpRight aria-hidden /></a>
          </div>
        </section>
        <section id="contact">
          <h2>Let’s work together<span>.</span></h2>
          <p>Tell me about your project, timeline and time zone.</p>
          <a className="button" href={`mailto:${email}`}>{email} <FiArrowUpRight aria-hidden /></a>
          <a href="https://wa.me/94715605887">WhatsApp <FiArrowUpRight aria-hidden /></a>
        </section>
      </main>
      <footer>
        © {new Date().getFullYear()} Chalana Shehara
        <a href="#top">Back to top <FiArrowUp aria-hidden /></a>
      </footer>
    </>
  );
}
