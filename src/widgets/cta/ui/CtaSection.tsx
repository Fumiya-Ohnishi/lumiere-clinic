import { SITE_NAME, SITE_HOURS } from '@/shared/config/constants'
import { ReservationButton } from '@/features/reservation'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './CtaSection.module.css'

export function CtaSection() {
  return (
    <section className={styles.root} id="contact">
      {/* Background decoration */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgLines} />
      </div>

      <div className={styles.container}>
        <AnimatedSection animation="fadeIn">
          <div className={styles.inner}>
            {/* Decorative top */}
            <div className={styles.topDecor} aria-hidden="true">
              <span className={styles.decorLine} />
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <circle cx="12" cy="12" r="8" stroke="#C9A96E" strokeWidth="0.8" />
                <circle cx="12" cy="12" r="3" fill="#C9A96E" opacity="0.5" />
              </svg>
              <span className={styles.decorLine} />
            </div>

            <p className={styles.eyebrow}>無料カウンセリング受付中</p>
            <h2 className={styles.heading}>
              {SITE_NAME}で、<br />
              <em className={styles.headingEm}>あなたらしい美</em>を。
            </h2>
            <p className={styles.sub}>
              最初の一歩は、無料カウンセリングから。<br />
              プレッシャーは一切ありません。あなたのペースでご相談ください。
            </p>

            <ReservationButton size="lg" />

            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>受付時間</span>
                <span className={styles.infoValue}>{SITE_HOURS}</span>
              </div>
              <div className={styles.infoDivider} aria-hidden="true" />
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>アクセス</span>
                <span className={styles.infoValue}>表参道駅 A5出口より徒歩3分</span>
              </div>
              <div className={styles.infoDivider} aria-hidden="true" />
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>お電話</span>
                <span className={styles.infoValue}>0120-XXX-XXX</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
