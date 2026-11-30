import './App.css'
import { Footer } from './components/Footer.tsx'
import { Hero } from './components/Hero.tsx'
import { Navbar } from './components/Navbar.tsx'
import { ProjectCard } from './components/ProjectCard.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'
import { jobs } from './data/experience.ts'
import { projects } from './data/projects.ts'
import { skillGroups } from './data/skills.ts'

function App() {
  return (
    <div className="site">
      <Navbar
        brand="Phillip Moore"
        links={[
          { href: '#experience', label: 'Experience' },
          { href: '#projects', label: 'Projects' },
          { href: '#skills', label: 'Skills' },
          { href: '#contact', label: 'Contact' },
        ]}
        end={<ThemeToggle />}
      />

      <main>
        <Hero
          className="motion-fade-in"
          title="Phillip Moore"
          tagline="Software Developer · C#, .NET, SQL Server · Houston, TX"
        />

        <section id="about" className="panel motion-fade-in motion-delay-1">
          <h2>About</h2>
          <p>
            Software developer with two years of professional C#/.NET experience building and
            maintaining mobile and web applications used by thousands of people in automotive
            dealerships and parts departments. I am comfortable working in large, long-lived
            codebases and moving them forward without disrupting the people who use them every
            day. Outside work I build .NET projects on public data sets, listed below.
          </p>
        </section>

        <section id="experience" className="panel motion-fade-in motion-delay-1">
          <h2>Experience</h2>
          {jobs.map((job) => (
            <article key={`${job.company}-${job.dates}`} className="job">
              <h3 className="job-title">
                {job.title} · {job.company}
              </h3>
              <p className="job-meta">
                {job.location} · {job.dates}
              </p>
              <p>{job.summary}</p>
              <ul className="job-systems">
                {job.systems.map((system) => (
                  <li key={system.name}>
                    <strong>{system.name}</strong> ({system.platform}): {system.detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section id="projects" className="panel motion-fade-in motion-delay-2">
          <h2>Projects</h2>
          <div className="project-grid" role="list">
            {projects.map((project) => (
              <div key={project.href} role="listitem">
                <ProjectCard
                  title={project.title}
                  href={project.href}
                  description={project.description}
                  tech={project.tech}
                />
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="panel motion-fade-in motion-delay-2">
          <h2>Skills</h2>
          <dl className="skill-groups">
            {skillGroups.map((group) => (
              <div key={group.label} className="skill-group">
                <dt>{group.label}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
          <p className="education">
            B.S. Computer Science, The University of Texas at San Antonio, 2024
          </p>
        </section>

        <Footer
          className="motion-fade-in motion-delay-3"
          email="phillipmoore3102@gmail.com"
          githubUrl="https://github.com/Phillipmoore01"
          linkedinUrl="https://www.linkedin.com/in/phillip-moore-aa41402a2/"
        />
      </main>
    </div>
  )
}

export default App
