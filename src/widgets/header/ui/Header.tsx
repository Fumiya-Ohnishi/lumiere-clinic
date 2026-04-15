import { useEffect, useState } from 'react'
import { SITE_NAME, NAV_LINKS } from '@/shared/config/constants'
import { Button } from '@/shared/ui/Button'
import styles from './Header.module.css'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={[styles.header, scrolled ? styles.scrolled : ''].filter(Boolean).join(' ')}>
      <div className={styles.inner}>
        {/* Logo */}
        <a
          href="#"
          className={styles.logo}
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        >
          <span className={styles.logoMain}>{SITE_NAME}</span>
          <span className={styles.logoSub}>Beauty Clinic</span>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              className={styles.navLink}
              onClick={() => scrollToSection(link.href)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className={styles.cta}>
          <Button
            size="sm"
            variant="outline"
            onClick={() => scrollToSection('#contact')}
          >
            予約する
          </Button>
        </div>

        {/* Hamburger */}
        <button
          className={[styles.hamburger, menuOpen ? styles.active : ''].filter(Boolean).join(' ')}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="メニューを開く"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={[styles.mobileMenu, menuOpen ? styles.mobileOpen : ''].filter(Boolean).join(' ')}>
        {NAV_LINKS.map((link) => (
          <button
            key={link.href}
            className={styles.mobileLink}
            onClick={() => scrollToSection(link.href)}
          >
            {link.label}
          </button>
        ))}
        <Button
          size="sm"
          variant="primary"
          onClick={() => scrollToSection('#contact')}
        >
          無料カウンセリング予約
        </Button>
      </div>
    </header>
  )
}
