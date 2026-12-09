import { FaGithub, FaLinkedin } from "react-icons/fa"
import AmbientLight from "@/components/effects/AmbientLight"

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
    <footer className="relative overflow-hidden border-t border-brand-border py-8 md:py-10">
      <AmbientLight intensity={0.55} />
      <div className="relative z-10 max-w-360 mx-auto px-6 flex flex-col gap-3 md:grid md:grid-cols-3 md:items-center md:gap-6">
        <span className="font-mono text-sm text-brand-muted-readable md:col-start-1 md:row-start-1">{copyright}</span>
        {footerText && (
          <span className="font-mono text-xs text-brand-muted-readable md:col-start-2 md:row-start-1 md:text-center">{footerText}</span>
        )}
        <div className="flex items-center gap-6 md:col-start-3 md:row-start-1 md:justify-end">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" aria-label={githubAriaLabel}
              className="text-brand-muted-readable hover:text-brand-text transition-colors focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent">
              <FaGithub size={20} />
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={linkedinAriaLabel}
              className="text-brand-muted-readable hover:text-brand-text transition-colors focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent">
              <FaLinkedin size={20} />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
