import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const PROJECT_ROUTE_PREFIX = '#/work/'

/**
 * Reads the current URL hash.
 *   "#/work/zaron" → { page: 'work', slug: 'zaron' }
 *   "#about"       → { page: 'home', anchor: 'about' }
 */
function parseHash() {
  const hash = window.location.hash

  if (hash.startsWith(PROJECT_ROUTE_PREFIX)) {
    return {
      page: 'work',
      slug: decodeURIComponent(hash.slice(PROJECT_ROUTE_PREFIX.length)),
    }
  }

  return { page: 'home', anchor: hash.slice(1) }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Minimal hash router. Plain "#section" links keep working as in-page
 * anchors; only a change of page or project swaps the rendered route.
 */
export function useRoute() {
  const [route, setRoute] = useState(parseHash)

  useEffect(() => {
    let currentRoute = parseHash()

    function handleHashChange() {
      const nextRoute = parseHash()
      const pageChanged =
        nextRoute.page !== currentRoute.page || nextRoute.slug !== currentRoute.slug

      currentRoute = nextRoute

      // In-page anchor on the same page: let the browser scroll.
      if (!pageChanged) return

      function swapRoute() {
        // Read the URL again: if another link was clicked while this transition
        // was waiting, the most recent one wins.
        const latestRoute = parseHash()
        flushSync(() => setRoute(latestRoute))

        const target = latestRoute.anchor && document.getElementById(latestRoute.anchor)
        if (target) {
          target.scrollIntoView()
        } else {
          window.scrollTo(0, 0)
        }
      }

      if (document.startViewTransition && !prefersReducedMotion()) {
        document.startViewTransition(swapRoute)
      } else {
        swapRoute()
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}
