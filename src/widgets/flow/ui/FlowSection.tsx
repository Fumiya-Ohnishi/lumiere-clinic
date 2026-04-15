import { SectionTitle } from '@/shared/ui/SectionTitle'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './FlowSection.module.css'

const steps = [
  {
    no: '01',
    title: '無料カウンセリング予約',
    body: 'お電話またはWebフォームより、ご都合の良い日時をご予約ください。完全予約制のため、待ち時間なくご来院いただけます。',
    time: '所要時間：約10分',
  },
  {
    no: '02',
    title: 'カウンセリング・診察',
    body: '担当医が60分かけてお悩みを丁寧にヒアリング。肌状態・骨格・ご希望を総合的に評価し、最適な施術プランをご提案します。',
    time: '所要時間：60分以上',
  },
  {
    no: '03',
    title: 'お見積もり・ご同意',
    body: '施術内容・費用・リスク・代替手段を書面でご説明します。十分にご理解・ご納得いただけた場合のみ、施術に進みます。',
    time: '所要時間：20〜30分',
  },
  {
    no: '04',
    title: '施術',
    body: '清潔で静かな個室にて、専門医が丁寧に施術を行います。施術中も状態を確認しながら進めますので、ご不安な点はいつでもお申し出ください。',
    time: '所要時間：施術により異なる',
  },
  {
    no: '05',
    title: 'アフターケア・経過確認',
    body: '施術後の注意事項をご説明し、アフターケア用品をお渡しします。1〜4週間後に無料フォローアップ診察を行い、経過を確認します。',
    time: '期間：施術後〜4週間',
  },
]

export function FlowSection() {
  return (
    <section className={styles.root} id="flow">
      <div className={styles.container}>
        <AnimatedSection>
          <SectionTitle
            en="Flow"
            ja="施術の流れ"
            sub="予約から施術後のフォローアップまで、すべてのステップで安心をご提供します。"
          />
        </AnimatedSection>

        <div className={styles.timeline}>
          {steps.map((step, i) => (
            <AnimatedSection key={step.no} delay={i * 100}>
              <div className={styles.step}>
                <div className={styles.stepLeft}>
                  <span className={styles.no}>{step.no}</span>
                  {i < steps.length - 1 && <span className={styles.line} aria-hidden="true" />}
                </div>
                <div className={styles.stepContent}>
                  <h3 className={styles.title}>{step.title}</h3>
                  <p className={styles.body}>{step.body}</p>
                  <span className={styles.time}>{step.time}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
