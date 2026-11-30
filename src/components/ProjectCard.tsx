export type ProjectCardProps = {
  title: string
  href: string
  description?: string
  tech?: readonly string[]
}

export function ProjectCard({ title, href, description, tech }: ProjectCardProps) {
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
    </article>
  )
}
