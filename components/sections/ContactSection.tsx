import { Mail, FileText } from "lucide-react"
import type { Locale } from "@/i18n/routing"
import { Link } from "@/i18n/navigation"
import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import { buttonVariants } from "@/components/ui/Button"
import MotionReveal from "@/components/shared/MotionReveal"

type ContactSectionProps = {
  heading?: string
  description?: string
  buttonLabel?: string
  email?: string
  resume?: string
  resumeLabel: string
  label: string
  locale: Locale
}

export default function ContactSection({ heading, description, buttonLabel, email, resume, resumeLabel, label, locale }: ContactSectionProps) {
  return (
    <Section id="contact" className="scroll-mt-16">
      <MotionReveal>
      <div className="text-center">
        <SectionHeader
          label={label}
          title={heading ?? ''}
          titleClassName="text-[clamp(1.5rem,7.5vw,2.5rem)] md:text-[3rem] text-balance"
        />
        <p className="font-sans text-brand-muted-readable text-base md:text-lg max-w-xl mx-auto mt-4">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {buttonLabel && email && (
            <a href={`mailto:${email}`} className={buttonVariants({ variant: "primary", className: "flex items-center gap-2" })}>
              <Mail size={16} aria-hidden="true" />
              {buttonLabel}
            </a>
          )}
          {resume && (
            <Link href="/cv" locale={locale} className={buttonVariants({ variant: "secondary", className: "flex items-center gap-2" })}>
              <FileText size={16} aria-hidden="true" />
              {resumeLabel}
            </Link>
          )}
        </div>
      </div>
      </MotionReveal>
    </Section>
  )
}