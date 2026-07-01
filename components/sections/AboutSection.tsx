import Link from "next/link"
import { Button } from "@/components/ui/Button"
import Section from "../layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"

type AboutSectionProps = {
  title?: string
  preview?: string
  buttonLabel?: string
  locale: string
}

export default function AboutSection({ title, preview, buttonLabel, locale }: AboutSectionProps) {
  if (!title && !preview) return null

  return (
    <Section>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <SectionHeader label="ABOUT" title={title} hideDivider />
        </div>
        <div className="space-y-6">
          <p className="font-sans text-brand-muted leading-relaxed">
            {preview}
          </p>
          {buttonLabel && (
            <Link href={`/${locale}/about`}>
              <Button variant="secondary">{buttonLabel}</Button>
            </Link>
          )}
        </div>
      </div>
    </Section>
  )
}
