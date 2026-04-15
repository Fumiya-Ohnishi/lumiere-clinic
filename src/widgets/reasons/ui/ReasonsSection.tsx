import { SectionTitle } from '@/shared/ui/SectionTitle'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './ReasonsSection.module.css'

const reasons = [
  {
    no: '1',
    title: '専門医による一貫したケア',
    body: '初診から施術・アフターフォローまで、すべて専門医が担当します。担当医が変わることなく、あなたの経過を継続的に管理します。',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="14" r="6" stroke="#C9A96E" strokeWidth="1" />
        <path d="M8 36c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#C9A96E" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    no: '2',
    title: '認定製剤のみ使用',
    body: '厚生労働省承認、または各国規制機関が認定した製剤・機器のみを使用。コスト削減のために品質を妥協することは一切ありません。',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M20 4l3.09 9.26H33l-7.86 5.71 3.09 9.26L20 23.52l-8.23 4.71 3.09-9.26L7 13.26h9.91L20 4z" stroke="#C9A96E" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    no: '3',
    title: 'プライバシーへの徹底配慮',
    body: '完全個室のカウンセリングルーム、スタッフへの守秘義務研修、個人情報管理の厳格化。あなたのプライバシーを最優先に守ります。',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect x="8" y="18" width="24" height="16" rx="2" stroke="#C9A96E" strokeWidth="1" />
        <path d="M14 18v-4a6 6 0 0112 0v4" stroke="#C9A96E" strokeWidth="1" strokeLinecap="round" />
        <circle cx="20" cy="27" r="2" fill="#C9A96E" />
      </svg>
    ),
  },
  {
    no: '4',
    title: '十分な診療時間の確保',
    body: '初回カウンセリングは最低60分を確保。施術の目的・リスク・代替手段を丁寧にご説明し、患者様が納得した上で施術を行います。',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" stroke="#C9A96E" strokeWidth="1" />
        <path d="M20 10v10l6 4" stroke="#C9A96E" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    no: '5',
    title: 'アフターケアの充実',
    body: '施術後のフォローアップ診察はすべて無料。24時間対応の緊急相談窓口を設け、施術後の不安を迅速にサポートします。',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M20 34S8 26 8 16a8 8 0 0116 0 8 8 0 0116 0c0 10-12 18-20 18z" stroke="#C9A96E" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    no: '6',
    title: '明朗会計',
    body: 'カウンセリング時に全費用を明示します。同意なく追加費用が発生することはありません。診断から施術まで一切の隠れた費用はゼロです。',
    icon: (
      <svg viewBox="0 0 40 40" fill="none">
        <rect x="7" y="10" width="26" height="20" rx="2" stroke="#C9A96E" strokeWidth="1" />
        <path d="M7 16h26M15 24h10" stroke="#C9A96E" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
]

export function ReasonsSection() {
  return (
    <section className={styles.root} id="reasons">
      <div className={styles.container}>
        <AnimatedSection>
          <SectionTitle
            en="Why Choose Us"
            ja="選ばれる理由"
            sub="6つの約束が、LUMIÈRE CLINICの品質を支えています。"
          />
        </AnimatedSection>

        <div className={styles.grid}>
          {reasons.map((r, i) => (
            <AnimatedSection key={r.no} delay={i * 80}>
              <div className={styles.card}>
                <div className={styles.iconWrap}>{r.icon}</div>
                <div className={styles.body}>
                  <div className={styles.header}>
                    <span className={styles.no}>0{r.no}</span>
                    <h3 className={styles.title}>{r.title}</h3>
                  </div>
                  <p className={styles.text}>{r.body}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
