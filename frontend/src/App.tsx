import { useEffect } from 'react'
import { CustomCursor } from './components/ui/CustomCursor'
import { GrainOverlay } from './components/ui/GrainOverlay'
import { Header } from './components/ui/Header'
import { JumpCurtain } from './components/ui/JumpCurtain'
import { SvgDefs } from './components/ui/SvgDefs'
import { ScrollTrigger } from './lib/gsap'
import { initLenis } from './lib/lenis'
import { SIMPLE } from './lib/simple'
import { AboutSection } from './scenes/AboutSection'
import { ContactSection } from './scenes/ContactSection'
import { ExperienceSection } from './scenes/ExperienceSection'
import { HeroPortal } from './scenes/HeroPortal'
import { ProjectsPanels } from './scenes/ProjectsPanels'
import { QAInspect } from './scenes/QAInspect'
import { StackCatalog } from './scenes/StackCatalog'

export default function App() {
  useEffect(() => {
    initLenis()
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  // Las fuentes cambian las medidas: recalcular pins cuando carguen.
  useEffect(() => {
    document.fonts?.ready.then(() => {
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })
  }, [])

  return (
    <>
      <SvgDefs />
      <a href="#sobre-mi" className="label sr-only z-[100] bg-bone p-2 text-ink focus:not-sr-only focus:fixed focus:left-2 focus:top-2">
        Saltar al contenido
      </a>
      <Header />
      <main>
        <HeroPortal />
        <AboutSection />
        <ExperienceSection />
        <StackCatalog />
        <ProjectsPanels />
        <QAInspect />
        <ContactSection />
      </main>
      {!SIMPLE && <GrainOverlay />}
      <JumpCurtain />
      {!SIMPLE && <CustomCursor />}
    </>
  )
}
