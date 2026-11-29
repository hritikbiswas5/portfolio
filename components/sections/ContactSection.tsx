import { Mail, Download } from "lucide-react"
import Section from "@/components/layout/Section"
import { buttonVariants } from "@/components/ui/Button"
import MotionReveal from "@/components/shared/MotionReveal"

type ContactSectionProps = {
  heading?: string
  description?: string
  buttonLabel?: string
  email?: string
  resume?: string
  resumeLabel: string
}

export default function ContactSection({ heading, description, buttonLabel, email, resume, resumeLabel }: ContactSectionProps) {
  return (
    <Section>
      <MotionReveal>
      <div className="text-center">
        <h2 className="font-heading uppercase text-brand-text text-4xl md:text-5xl font-bold">
          {heading}
        </h2>
        <p className="font-sans text-brand-muted-readable text-base md:text-lg max-w-xl mx-auto mt-4">
          {description}
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          {buttonLabel && email && (
            <a href={`mailto:${email}`} className={buttonVariants({ variant: "primary", className: "flex items-center gap-2" })}>
              <Mail size={16} aria-hidden="true" />
              {buttonLabel}
            </a>
          )}
          {resume && (
            <a href={resume} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "secondary", className: "flex items-center gap-2" })}>
              <Download size={16} aria-hidden="true" />
              {resumeLabel}
            </a>
          )}
        </div>
      </div>
      </MotionReveal>
    </Section>
  )
}