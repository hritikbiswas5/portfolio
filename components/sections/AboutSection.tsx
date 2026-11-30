import Link from "next/link"
import { buttonVariants } from "@/components/ui/Button"
import Section from "../layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import MotionReveal from "@/components/shared/MotionReveal"

type AboutSectionProps = {
  title?: string
  preview?: string
  buttonLabel?: string
  label: string
  locale: string
}

export default function AboutSection({ title, preview, buttonLabel, label, locale }: AboutSectionProps) {
  if (!title) return null

  return (
    <Section>
      <MotionReveal>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <SectionHeader label={label} title={title} hideDivider />
        </div>
        <div className="space-y-6">
          <p className="font-sans text-lg leading-relaxed text-brand-text">
            {preview}
          </p>
          {buttonLabel && (
            <Link href={`/${locale}/about`} className={buttonVariants({ variant: "secondary" })}>
              {buttonLabel}
            </Link>
          )}
        </div>
      </div>
      </MotionReveal>
    </Section>
  )
}
