import { FaGithub, FaLinkedin  } from "react-icons/fa"

type FooterProps = {
  footerText?: string
  copyright?: string
  github?: string
  linkedin?: string
  githubAriaLabel: string
  linkedinAriaLabel: string
}


export default function Footer({ footerText, copyright, github, linkedin, githubAriaLabel, linkedinAriaLabel }: FooterProps) {
  return (
    <footer className="border-t border-brand-border py-6">
      <div className="max-w-screen-xl mx-auto px-6 flex items-center justify-between">
        <span className="font-mono text-brand-muted-readable text-sm">{copyright}</span>
        {footerText && (
          <span className="font-mono text-brand-muted-readable text-xs">{footerText}</span>
        )}
        <div className="flex items-center gap-6">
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
