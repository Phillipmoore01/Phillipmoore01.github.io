export type ProjectCardProps = {
  title: string
  href: string
  description?: string
  tech?: readonly string[]
  writeupHref?: string
}

export function ProjectCard({ title, href, description, tech, writeupHref }: ProjectCardProps) {
  return (
    <article className="project-card">
      <h3 className="project-card-title">
        <a href={href} rel="noreferrer">
          {title}
        </a>
      </h3>
      {description ? <p className="project-card-desc">{description}</p> : null}
      {tech && tech.length > 0 ? (
        <ul className="tag-list" aria-label={`${title} technologies`}>
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {writeupHref ? (
        <p className="project-card-more">
          <a href={writeupHref}>Read the write-up</a>
        </p>
      ) : null}
    </article>
  )
}
