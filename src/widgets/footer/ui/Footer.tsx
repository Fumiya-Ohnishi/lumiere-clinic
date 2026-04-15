import { SITE_NAME, SITE_ADDRESS, SITE_TEL, SITE_EMAIL, SITE_HOURS, NAV_LINKS } from '@/shared/config/constants'
import styles from './Footer.module.css'

export function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.root}>
      <div className={styles.container}>
        {/* Top row */}
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.brandName}>{SITE_NAME}</p>
            <p className={styles.brandSub}>Luxury Beauty Clinic</p>
            <p className={styles.brandTagline}>上質な美を、静かに。</p>
          </div>

          <nav className={styles.nav}>
            <p className={styles.navHeading}>Menu</p>
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                className={styles.navLink}
                onClick={() => scrollTo(link.href)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className={styles.contact}>
            <p className={styles.navHeading}>Access</p>
            <address className={styles.address}>
              <p>{SITE_ADDRESS}</p>
              <p>TEL: {SITE_TEL}</p>
              <p>
                <a href={`mailto:${SITE_EMAIL}`} className={styles.mail}>{SITE_EMAIL}</a>
              </p>
              <p className={styles.hours}>{SITE_HOURS}</p>
            </address>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} aria-hidden="true">
          <span className={styles.dividerLine} />
          <svg viewBox="0 0 20 20" width="12" height="12" fill="none">
            <circle cx="10" cy="10" r="6" stroke="#C9A96E" strokeWidth="0.8" />
            <circle cx="10" cy="10" r="2" fill="#C9A96E" opacity="0.5" />
          </svg>
          <span className={styles.dividerLine} />
        </div>

        {/* Bottom row */}
        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} {SITE_NAME}. All Rights Reserved.
          </p>
          <div className={styles.legal}>
            <button className={styles.legalLink}>プライバシーポリシー</button>
            <button className={styles.legalLink}>特定商取引法に基づく表記</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
