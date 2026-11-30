import { FaGithub, FaLinkedin } from "react-icons/fa"

type FooterProps = {
  name?: string
  footerText?: string
  copyright?: string
  github?: string
  linkedin?: string
  githubAriaLabel: string
  linkedinAriaLabel: string
}

export default function Footer({ name, footerText, copyright, github, linkedin, githubAriaLabel, linkedinAriaLabel }: FooterProps) {
  return (
    <footer className="border-t border-brand-border py-8 md:py-10">
      <div className="max-w-360 mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:items-center">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-sm uppercase text-brand-muted-readable">
            {name}
          </span>
          <span className="font-mono text-sm text-brand-muted-readable">{copyright}</span>
          {footerText && (
            <span className="font-mono text-xs text-brand-muted-readable">{footerText}</span>
          )}
        </div>
        <div className="flex items-center gap-6 md:justify-end">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" aria-label={githubAriaLabel}
              className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent">
              <FaGithub size={20} />
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={linkedinAriaLabel}
              className="text-brand-muted hover:text-brand-text transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent">
              <FaLinkedin size={20} />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
