import type { Project, ProjectWriteup as Writeup } from '../data/projects.ts'

export type ProjectWriteupProps = {
  project: Project
  writeup: Writeup
}

export function ProjectWriteup({ project, writeup }: ProjectWriteupProps) {
  const headingId = `${project.slug}-title`
  return (
    <article id={project.slug} className="writeup" aria-labelledby={headingId}>
      <h3 id={headingId} className="writeup-title">
        {project.title}
      </h3>
      <h4>Problem</h4>
      <p>{writeup.problem}</p>
      <h4>Approach</h4>
      <ul>
        {writeup.approach.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h4>Results</h4>
      <ul>
        {writeup.results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h4>Next</h4>
      <p>{writeup.next}</p>
      <p className="writeup-source">
        <a href={project.href} rel="noreferrer">
          Source on GitHub
        </a>
      </p>
    </article>
  )
}
