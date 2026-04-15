import { SectionTitle } from '@/shared/ui/SectionTitle'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './PhilosophySection.module.css'

const pillars = [
  {
    num: '01',
    title: '科学と芸術の融合',
    body: '美容医療は医学的知識と審美的感覚の両輪で成り立ちます。最新のエビデンスと、長年培った感性で、あなただけの美を設計します。',
  },
  {
    num: '02',
    title: '自然な美しさへの敬意',
    body: 'あなた本来の魅力を引き出すことが私たちの使命です。過剰な処置は行わず、10年後も後悔しない、品格ある美を提供します。',
  },
  {
    num: '03',
    title: '安全と透明性の追求',
    body: '施術リスク・費用・代替手段を包み隠さずお伝えします。患者様が十分な情報に基づき決断できる環境を守り続けます。',
  },
]

export function PhilosophySection() {
  return (
    <section className={styles.root} id="philosophy">
      <div className={styles.container}>
        <AnimatedSection>
          <SectionTitle
            en="Philosophy"
            ja="私たちの理念"
            sub="美容医療は、あなたの人生をより豊かにするための選択です。"
          />
        </AnimatedSection>

        {/* Quote */}
        <AnimatedSection delay={150}>
          <blockquote className={styles.quote}>
            <p className={styles.quoteText}>
              「美とは、内側から輝くもの。<br />
              私たちはその光を、静かに導く存在でありたい。」
            </p>
            <footer className={styles.quoteAuthor}>桜井 美玲 院長</footer>
          </blockquote>
        </AnimatedSection>

        {/* Pillars */}
        <div className={styles.pillars}>
          {pillars.map((p, i) => (
            <AnimatedSection key={p.num} delay={i * 120}>
              <div className={styles.pillar}>
                <span className={styles.pillarNum}>{p.num}</span>
                <div className={styles.pillarLine} aria-hidden="true" />
                <h3 className={styles.pillarTitle}>{p.title}</h3>
                <p className={styles.pillarBody}>{p.body}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Decorative background */}
      <div className={styles.decorBg} aria-hidden="true">
        <div className={styles.decorCircle} />
      </div>
    </section>
  )
}
