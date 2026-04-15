import { SITE_NAME, SITE_TAGLINE } from '@/shared/config/constants'
import { Button } from '@/shared/ui/Button'
import styles from './HeroSection.module.css'

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.root} id="hero">
      {/* Animated background */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
        <div className={styles.gridLines} />
      </div>

      {/* Decorative circle frame */}
      <div className={styles.circleFrame} aria-hidden="true">
        <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="250" cy="250" r="230" stroke="url(#goldGrad)" strokeWidth="0.5" />
          <circle cx="250" cy="250" r="200" stroke="url(#goldGrad)" strokeWidth="0.3" strokeDasharray="4 8" />
          <circle cx="250" cy="250" r="160" stroke="url(#goldGrad)" strokeWidth="0.5" />
          <defs>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="500" y2="500">
              <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#E8D5B0" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#C9A96E" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Abstract portrait silhouette */}
      <div className={styles.portrait} aria-hidden="true">
        <svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="100" cy="75" rx="45" ry="52" fill="url(#portraitGrad)" opacity="0.15" />
          <path d="M55 160 Q60 130 100 128 Q140 130 145 160 L150 260 Q100 275 50 260 Z"
            fill="url(#portraitGrad)" opacity="0.12" />
          <ellipse cx="100" cy="75" rx="42" ry="49" stroke="url(#portraitStroke)" strokeWidth="0.8" fill="none" />
          <defs>
            <radialGradient id="portraitGrad" cx="50%" cy="40%">
              <stop offset="0%" stopColor="#C9A96E" />
              <stop offset="100%" stopColor="#E8D5B0" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="portraitStroke" x1="55" y1="26" x2="145" y2="124">
              <stop stopColor="#C9A96E" stopOpacity="0.8" />
              <stop offset="1" stopColor="#E8D5B0" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          <span className={styles.eyebrowText}>Luxury Beauty Clinic · Tokyo</span>
          <span className={styles.eyebrowLine} />
        </div>

        <h1 className={styles.title}>
          <span className={styles.titleMain}>{SITE_NAME}</span>
          <span className={styles.titleSub}>{SITE_TAGLINE}</span>
        </h1>

        <p className={styles.description}>
          最高水準の美容医療と、静かで上品な空間。<br />
          あなた本来の美しさを、丁寧に引き出します。
        </p>

        <div className={styles.actions}>
          <Button size="lg" variant="primary" onClick={() => scrollTo('contact')}>
            無料カウンセリング予約
          </Button>
          <Button size="lg" variant="outline" onClick={() => scrollTo('treatments')}>
            施術メニューを見る
          </Button>
        </div>

        <p className={styles.note}>初回カウンセリング無料 ／ 完全予約制</p>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  )
}
