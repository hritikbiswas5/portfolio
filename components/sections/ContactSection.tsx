import { Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/Button"

type ContactSectionProps = {
  heading?: string
  description?: string
  buttonLabel?: string
  email?: string
  resume?: string
}

export default function ContactSection({ heading, description, buttonLabel, email, resume }: ContactSectionProps) {
  return (
    <section className="border-t border-b border-brand-border py-20">
      <div className="max-w-screen-xl mx-auto px-6 text-center">
        <h2 className="font-heading uppercase text-brand-text text-3xl md:text-4xl">
          {heading}
        </h2>
        <p className="font-sans text-brand-muted max-w-xl mx-auto mt-4">
          {description}
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          {buttonLabel && email && (
            <a href={`mailto:${email}`}>
              <Button variant="primary" className="flex items-center gap-2">
                <Mail size={16} />
                {buttonLabel}
              </Button>
            </a>
          )}
          {resume && (
            <a href={resume} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" className="flex items-center gap-2">
                <Download size={16} />
                DOWNLOAD CV
              </Button>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}