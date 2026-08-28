import { useState } from 'react'
import './styles.css'

type Project = {
  number: string
  title: string
  description: string
  tags: string[]
  className: string
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Lumen Finance',
    description: 'A calmer way for independent teams to understand their money in real time.',
    tags: ['Product design', 'React', 'Data viz'],
    className: 'project-lumen',
  },
  {
    number: '02',
    title: 'Field Notes',
    description: 'A lightweight publishing toolkit for people who think best on the move.',
    tags: ['Next.js', 'TypeScript', 'CMS'],
    className: 'project-field',
  },
  {
    number: '03',
    title: 'Morrow Health',
    description: 'Making personal health data feel human, useful, and a little less overwhelming.',
    tags: ['UX strategy', 'React Native', 'Research'],
    className: 'project-morrow',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Alex Morgan home">AM<span>.</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="availability" href="#contact"><i /> Available for work</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Independent product engineer <span>Based in Toronto</span></p>
            <h1>I make digital things<br /><em>feel inevitable.</em></h1>
            <p className="hero-intro">I help ambitious teams turn complex problems into simple, useful products that people want to come back to.</p>
            <a className="text-link" href="#work">See selected work <span>↘</span></a>
          </div>
          <div className="hero-art" aria-label="Abstract cream and orange graphic">
            <div className="art-ring" />
            <div className="art-disc" />
            <div className="art-line" />
            <span className="art-label">Thoughtful<br />by default</span>
          </div>
          <div className="scroll-cue">Scroll to explore <span>↓</span></div>
        </section>

        <section className="intro-strip" id="about">
          <p className="section-kicker">A little about me</p>
          <div>
            <h2>Good work lives somewhere between <span>curiosity</span> and craft.</h2>
            <p className="about-copy">I am a product-minded developer with 7+ years of experience building at the intersection of technology, design, and real human needs. I care about the details, the bigger picture, and the space between them.</p>
            <a className="text-link dark-link" href="#contact">More about my approach <span>↗</span></a>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading"><p className="section-kicker">Selected work</p><p className="project-count">03 / 08</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project ${project.className}`} key={project.number}>
                <div className="project-visual"><span className="visual-mark">{project.number}</span><span className="visual-word">{project.title.split(' ')[0]}</span></div>
                <div className="project-info"><p className="project-number">{project.number}</p><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="project-link" href="#contact" aria-label={`View ${project.title} project`}>View case study <span>↗</span></a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="section-kicker">Have a good one?</p>
          <h2>Let’s make something<br /><em>worth remembering.</em></h2>
          <a className="email-link" href="mailto:hello@alexmorgan.dev">hello@alexmorgan.dev <span>↗</span></a>
          <div className="contact-meta"><span>Currently open to select freelance projects</span><span>© 2026 Alex Morgan</span></div>
        </section>
      </main>
    </div>
  )
}

export default App
