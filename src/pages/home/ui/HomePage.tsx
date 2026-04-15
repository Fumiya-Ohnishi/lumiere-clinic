import { HeroSection } from '@/widgets/hero'
import { PhilosophySection } from '@/widgets/philosophy'
import { TreatmentsSection } from '@/widgets/treatments'
import { ReasonsSection } from '@/widgets/reasons'
import { DoctorsSection } from '@/widgets/doctors'
import { PricingSection } from '@/widgets/pricing'
import { FlowSection } from '@/widgets/flow'
import { FaqSection } from '@/widgets/faq'
import { CtaSection } from '@/widgets/cta'

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <PhilosophySection />
      <TreatmentsSection />
      <ReasonsSection />
      <DoctorsSection />
      <PricingSection />
      <FlowSection />
      <FaqSection />
      <CtaSection />
    </main>
  )
}
