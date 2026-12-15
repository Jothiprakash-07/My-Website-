import { useEffect } from 'react'

import Footer from './components/layout/Footer/Footer'
import Navbar from './components/layout/Navbar/Navbar'
import { person } from './data/profile'
import { getProjectBySlug } from './data/projects'
import { useReveal } from './hooks/useReveal'
import { useRoute } from './hooks/useRoute'
import HomePage from './pages/HomePage'
import ProjectDetailsPage from './pages/ProjectDetailsPage/ProjectDetailsPage'

const DEFAULT_TITLE = `${person.name} — ${person.titles.join(' & ')}`

function getPageTitle(route) {
  const project = route.page === 'work' && getProjectBySlug(route.slug)

  if (project) return `${project.title} — ${project.category} | ${person.name}`
  if (route.page === 'work') return `Project not found | ${person.name}`
  return DEFAULT_TITLE
}

function focusMainContent(event) {
  event.preventDefault()
  document.getElementById('main').focus()
}

export default function App() {
  const route = useRoute()
  const pageKey = route.page === 'work' ? route.slug : 'home'

  useReveal(pageKey)

  useEffect(() => {
    document.title = getPageTitle(route)
  }, [route])

  // On first load, jump to a deep-linked section (e.g. /#experience) once it has rendered.
  useEffect(() => {
    if (route.page === 'home' && route.anchor) {
      document.getElementById(route.anchor)?.scrollIntoView()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <a className="skip-link" href="#main" onClick={focusMainContent}>
        Skip to content
      </a>

      <Navbar page={route.page} />

      <main id="main" tabIndex={-1} key={pageKey}>
        {route.page === 'work' ? <ProjectDetailsPage slug={route.slug} /> : <HomePage />}
      </main>

      <Footer />
    </>
  )
}
