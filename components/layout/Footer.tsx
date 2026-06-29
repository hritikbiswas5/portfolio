import { FaGithub, FaLinkedin  } from "react-icons/fa"

type FooterProps = {
  footerText?: string
  copyright?: string
  github?: string
  linkedin?: string
}


export default function Footer({ footerText, copyright, github, linkedin }: FooterProps) {
  const left = copyright || footerText

  return (
    <footer className="border-t border-brand-border py-6">
      <div className="max-w-screen-xl mx-auto px-6 flex items-center justify-between">
        <span className="font-mono text-brand-muted text-sm">{copyright}</span>
        {footerText && (
          <span className="font-mono text-brand-muted text-xs">{footerText}</span>
        )}
        <div className="flex items-center gap-6">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer"
              className="text-brand-muted hover:text-brand-text transition-colors">
              <FaGithub size={20} />
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer"
              className="text-brand-muted hover:text-brand-text transition-colors">
              <FaLinkedin size={20} />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
