import { useEffect } from 'react'

const OBSERVER_OPTIONS = {
  rootMargin: '0px 0px -8% 0px',
  threshold: 0.12,
}

/**
 * Adds the `is-visible` class to every [data-reveal] element as it scrolls
 * into view. Pass a value that changes when the page content changes so
 * newly rendered elements are observed.
 */
export function useReveal(dependency) {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]:not(.is-visible)')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, OBSERVER_OPTIONS)

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [dependency])
}
