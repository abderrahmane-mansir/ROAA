import './style.css'
import { siteConfig } from './config'

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Footer year ---------- */
const yearEl = document.querySelector('#year')
if (yearEl) yearEl.textContent = String(new Date().getFullYear())

/* ---------- Mobile menu ---------- */
const menuButton = document.querySelector<HTMLButtonElement>('#menuButton')
const primaryNav = document.querySelector<HTMLElement>('#primaryNav')

function setMenuOpen(open: boolean): void {
  if (!menuButton || !primaryNav) return
  menuButton.setAttribute('aria-expanded', String(open))
  primaryNav.classList.toggle('is-open', open)
}

menuButton?.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true')
})

primaryNav?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) setMenuOpen(false)
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && primaryNav?.classList.contains('is-open')) {
    setMenuOpen(false)
    menuButton?.focus()
  }
})

/* ---------- Hero eye: the X pupil follows the pointer ---------- */
const heroPupil = document.querySelector<SVGGElement>('#heroPupil')
const heroSection = document.querySelector<HTMLElement>('.hero')

if (heroPupil && heroSection && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  let frame = 0
  let targetX = 0
  let targetY = 0

  heroSection.addEventListener('pointermove', (event) => {
    const rect = heroSection.getBoundingClientRect()
    // Normalised -1..1 from the section centre, scaled to a subtle glance.
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2 * 16
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2 * 10
    if (frame) return
    frame = window.requestAnimationFrame(() => {
      heroPupil.style.transform = `translate(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px)`
      frame = 0
    })
  })

  heroSection.addEventListener('pointerleave', () => {
    heroPupil.style.transform = 'translate(0px, 0px)'
  })
}

/* ---------- Scroll progress bar ---------- */
const progressBar = document.querySelector<HTMLElement>('#scrollProgressBar')

if (progressBar) {
  let ticking = false
  const updateProgress = (): void => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0
    progressBar.style.transform = `scaleX(${ratio})`
    ticking = false
  }
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateProgress)
      }
    },
    { passive: true },
  )
  updateProgress()
}

/* ---------- Reveal on scroll ---------- */
const revealElements = document.querySelectorAll<HTMLElement>('.reveal')

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((el) => el.classList.add('is-visible'))
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )
  revealElements.forEach((el) => revealObserver.observe(el))
}

/* ---------- Active nav link ---------- */
const navLinks = new Map<string, HTMLAnchorElement>()
document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((link) => {
  const key = link.dataset.navLink
  if (key) navLinks.set(key, link)
})

if ('IntersectionObserver' in window && navLinks.size > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        navLinks.forEach((link) => link.removeAttribute('aria-current'))
        navLinks.get(entry.target.id)?.setAttribute('aria-current', 'true')
      }
    },
    { rootMargin: '-38% 0px -52% 0px' },
  )
  document.querySelectorAll<HTMLElement>('[data-section]').forEach((section) => sectionObserver.observe(section))
}

/* ---------- Perspectives readout ---------- */
const readout = document.querySelector<HTMLElement>('#perspReadout')
const perspButtons = document.querySelectorAll<HTMLButtonElement>('.persp-item button')
const defaultReadout = readout?.textContent ?? ''

function activatePerspective(button: HTMLButtonElement): void {
  perspButtons.forEach((btn) => btn.classList.toggle('is-active', btn === button))
  if (readout && button.dataset.readout) readout.textContent = button.dataset.readout
}

perspButtons.forEach((button) => {
  button.addEventListener('pointerenter', () => activatePerspective(button))
  button.addEventListener('focus', () => activatePerspective(button))
  button.addEventListener('click', () => activatePerspective(button))
})

document.querySelector('.persp-list')?.addEventListener('pointerleave', () => {
  perspButtons.forEach((btn) => btn.classList.remove('is-active'))
  if (readout) readout.textContent = defaultReadout
})

/* ---------- Join / contact (config-driven) ---------- */
/**
 * Renders the primary call to action from src/config.ts:
 *  1. recruitment form URL if set, else
 *  2. a mailto link if a contact email is set, else
 *  3. an honest "opening soon" notice — never a dead button.
 * Social links render only when a URL is configured.
 */
function isExternal(url: string): boolean {
  return /^https?:\/\//i.test(url)
}

function renderJoin(): void {
  const container = document.querySelector<HTMLElement>('#joinActions')
  if (!container) return
  const { recruitmentFormUrl, contactEmail, socials } = siteConfig
  const parts: string[] = []

  if (recruitmentFormUrl) {
    const external = isExternal(recruitmentFormUrl)
    parts.push(
      `<a class="button button-solid" href="${recruitmentFormUrl}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>Express interest <span aria-hidden="true">↗</span></a>`,
    )
  } else if (contactEmail) {
    parts.push(
      `<a class="button button-solid" href="mailto:${contactEmail}?subject=ROAA%20—%20expressing%20interest">Express interest by email <span aria-hidden="true">↗</span></a>`,
    )
  } else {
    parts.push(
      `<p class="join-soon"><strong>Interest form — opening soon</strong>The founding team is preparing recruitment. The interest form link will appear here as soon as it opens.</p>`,
    )
  }

  if (contactEmail && recruitmentFormUrl) {
    parts.push(`<a class="join-email" href="mailto:${contactEmail}">${contactEmail}</a>`)
  }

  const liveSocials = socials.filter((social) => social.url.trim() !== '')
  if (liveSocials.length > 0) {
    const items = liveSocials
      .map((social) => {
        const external = isExternal(social.url)
        return `<li><a href="${social.url}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${social.label} <span aria-hidden="true">↗</span></a></li>`
      })
      .join('')
    parts.push(`<ul class="join-socials">${items}</ul>`)
  }

  container.innerHTML = parts.join('')
}

function renderFooterSocials(): void {
  const footerSocials = document.querySelector<HTMLElement>('#footerSocials')
  if (!footerSocials) return
  const liveSocials = siteConfig.socials.filter((social) => social.url.trim() !== '')
  if (liveSocials.length === 0) return
  footerSocials.hidden = false
  footerSocials.innerHTML = liveSocials
    .map((social) => {
      const external = isExternal(social.url)
      return `<a href="${social.url}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${social.label}</a>`
    })
    .join('')
}

renderJoin()
renderFooterSocials()
