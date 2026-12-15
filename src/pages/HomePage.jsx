import About from '../components/sections/About/About'
import Experience from '../components/sections/Experience/Experience'
import Hero from '../components/sections/Hero/Hero'
import Marquee from '../components/sections/Marquee/Marquee'
import MoreWork from '../components/sections/MoreWork/MoreWork'
import Process from '../components/sections/Process/Process'
import Projects from '../components/sections/Projects/Projects'
import Resume from '../components/sections/Resume/Resume'
import Skills from '../components/sections/Skills/Skills'

/** The single-page home route. Sections render in this order. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Projects />
      <MoreWork />
      <About />
      <Experience />
      <Skills />
      <Process />
      <Resume />
    </>
  )
}
