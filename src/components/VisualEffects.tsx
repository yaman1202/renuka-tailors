import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const revealSelector = [
  'main > section:not(.home-hero)',
  '.photo-gallery-item',
  '.collection-entry',
  '.service-page-card',
  '.journal-card',
  '.steps-grid article',
  '.why-grid article',
  '.founder-profile',
].join(', ')

export function VisualEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(revealSelector))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!targets.length || !('IntersectionObserver' in window) || reducedMotion.matches) return

    const show = (target: HTMLElement) => {
      target.classList.remove('motion-reveal-pending')
      target.classList.add('motion-revealed')
      observer.unobserve(target)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) show(entry.target as HTMLElement)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' })

    targets.forEach((target, index) => {
      target.style.setProperty('--motion-delay', `${(index % 5) * 55}ms`)
      target.classList.add('motion-reveal-pending')
      observer.observe(target)
    })

    const revealAll = () => {
      observer.disconnect()
      targets.forEach((target) => {
        target.classList.remove('motion-reveal-pending')
        target.classList.add('motion-revealed')
      })
    }
    const onMotionPreferenceChange = () => {
      if (reducedMotion.matches) revealAll()
    }
    reducedMotion.addEventListener('change', onMotionPreferenceChange)

    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', onMotionPreferenceChange)
      targets.forEach((target) => {
        target.classList.remove('motion-reveal-pending', 'motion-revealed')
        target.style.removeProperty('--motion-delay')
      })
    }
  }, [pathname])

  return null
}
