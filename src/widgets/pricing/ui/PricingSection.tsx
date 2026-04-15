import { pricePlans } from '@/entities/plan'
import { SectionTitle } from '@/shared/ui/SectionTitle'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './PricingSection.module.css'

export function PricingSection() {
  return (
    <section className={styles.root} id="pricing">
      <div className={styles.container}>
        <AnimatedSection>
          <SectionTitle
            en="Pricing"
            ja="料金案内"
            sub="すべての費用はカウンセリング時に明示します。隠れた費用は一切ありません。"
          />
        </AnimatedSection>

        <div className={styles.grid}>
          {pricePlans.map((plan, i) => (
            <AnimatedSection key={plan.id} delay={i * 80}>
              <div className={styles.card}>
                <h3 className={styles.category}>{plan.category}</h3>
                <div className={styles.divider} aria-hidden="true" />
                <ul className={styles.list}>
                  {plan.items.map((item) => (
                    <li key={item.name} className={styles.item}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.itemRight}>
                        <span className={styles.price}>{item.price}</span>
                        {item.note && <span className={styles.note}>{item.note}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={300}>
          <p className={styles.disclaimer}>
            ※ 表示価格はすべて税込です。施術内容・使用製剤・照射回数等により異なる場合があります。
            正確な料金はカウンセリング時にお見積もりいたします。
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
