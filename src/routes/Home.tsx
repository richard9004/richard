import { AboutSection } from '@/components/home/AboutSection'
import { ContactSection } from '@/components/home/ContactSection'
import { Hero } from '@/components/home/Hero'
import { ImpactSection } from '@/components/home/ImpactSection'
import { StackStrip } from '@/components/home/StackStrip'
import { WalkthroughsSection } from '@/components/home/WalkthroughsSection'
import { WorkSection } from '@/components/home/WorkSection'
import { usePageTitle } from '@/lib/usePageTitle'

export default function Home() {
  usePageTitle('Richard Mendes — Senior Full Stack Engineer')

  return (
    <>
      <Hero />
      <StackStrip />
      <WorkSection />
      <ImpactSection />
      <WalkthroughsSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}
