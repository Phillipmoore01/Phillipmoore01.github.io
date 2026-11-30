import { ContactForm } from './ContactForm.tsx'

export type FooterProps = {
  email: string
  githubUrl: string
  linkedinUrl: string
  resumeHref: string
  className?: string
}

function linkLabel(url: string): string {
  try {
    const u = new URL(url)
    const path = u.pathname.replace(/\/$/, '')
    return `${u.hostname.replace(/^www\./, '')}${path}`
  } catch {
    return url
  }
}

export function Footer({ email, githubUrl, linkedinUrl, resumeHref, className }: FooterProps) {
  const mailto = `mailto:${email}`
  const cls = ['panel', 'site-footer', className].filter(Boolean).join(' ')

  return (
    <footer id="contact" className={cls}>
      <h2>Contact</h2>
      <ContactForm fallbackEmail={email} />
      <p>
        Email:{' '}
        <a href={mailto}>{email}</a>
      </p>
      <p>
        GitHub:{' '}
        <a href={githubUrl} rel="noreferrer">
          {linkLabel(githubUrl)}
        </a>
      </p>
      <p>
        LinkedIn:{' '}
        <a href={linkedinUrl} rel="noreferrer">
          {linkLabel(linkedinUrl)}
        </a>
      </p>
      <p>
        Resume: <a href={resumeHref}>PDF</a>
      </p>
    </footer>
  )
}
