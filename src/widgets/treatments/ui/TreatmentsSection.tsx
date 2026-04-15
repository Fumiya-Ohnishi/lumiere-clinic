import { treatments } from '@/entities/treatment'
import { SectionTitle } from '@/shared/ui/SectionTitle'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './TreatmentsSection.module.css'

export function TreatmentsSection() {
  return (
    <section className={styles.root} id="treatments">
      <div className={styles.container}>
        <AnimatedSection>
          <SectionTitle
            en="Treatments"
            ja="施術メニュー"
            sub="あなたの悩みと理想に応じた、最適な施術プランをご提案します。"
          />
        </AnimatedSection>

        <div className={styles.grid}>
          {treatments.map((t, i) => (
            <AnimatedSection key={t.id} delay={i * 80} className={styles.cardWrapper}>
              <article className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.icon} aria-hidden="true">{t.icon}</span>
                  <span className={styles.category}>{t.category}</span>
                </div>
                <h3 className={styles.name}>{t.name}</h3>
                <p className={styles.desc}>{t.description}</p>
                <div className={styles.tags}>
                  {t.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <div className={styles.cardDecor} aria-hidden="true" />
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
