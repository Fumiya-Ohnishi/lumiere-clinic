import { FaqAccordion } from '@/features/faq-accordion'
import { SectionTitle } from '@/shared/ui/SectionTitle'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './FaqSection.module.css'

const faqItems = [
  {
    id: 'faq1',
    question: 'カウンセリングは本当に無料ですか？',
    answer:
      'はい、初回カウンセリングは完全無料です。カウンセリング当日に施術を行うことは一切ありません。十分にご検討いただいたうえで、次回のご予約をお取りいただけます。',
  },
  {
    id: 'faq2',
    question: 'ダウンタイムが気になります。仕事をしながら通えますか？',
    answer:
      '施術によって異なりますが、多くの施術（HIFU・フォトフェイシャル・ヒアルロン酸など）は当日から通常のお仕事が可能です。ダウンタイムが発生する施術については、事前にカウンセリングで詳しくご説明します。',
  },
  {
    id: 'faq3',
    question: '一人で行くのが不安なのですが、付き添いは可能ですか？',
    answer:
      'もちろん可能です。完全個室でのカウンセリングとなりますので、ご家族やご友人のご同席も歓迎しております。',
  },
  {
    id: 'faq4',
    question: '施術後に何か問題が生じた場合、どうすればよいですか？',
    answer:
      '施術後24時間対応の緊急相談窓口を設けています。通常の経過であれば、担当医からアフターケアの手順をお伝えします。万が一、予期しない症状が出た場合は速やかにご連絡ください。必要に応じて緊急診察を行います。',
  },
  {
    id: 'faq5',
    question: '何歳から施術を受けられますか？',
    answer:
      '基本的に20歳以上の方を対象としています。一部の施術は18歳以上で保護者同意がある場合に対応可能です。詳細はカウンセリング時にご相談ください。',
  },
  {
    id: 'faq6',
    question: '妊娠中・授乳中でも受けられますか？',
    answer:
      '妊娠中・授乳中の方への多くの施術はご遠慮いただいています。安全を最優先に考えており、授乳終了後に改めてご相談いただくことをお勧めします。',
  },
  {
    id: 'faq7',
    question: '支払い方法を教えてください。',
    answer:
      '現金・各種クレジットカード・医療ローン（無利子分割）に対応しています。施術費用が高額になる場合は、分割払いプランについてカウンセリング時にご相談ください。',
  },
]

export function FaqSection() {
  return (
    <section className={styles.root} id="faq">
      <div className={styles.container}>
        <AnimatedSection>
          <SectionTitle
            en="FAQ"
            ja="よくある質問"
            sub="ご不明な点はカウンセリング時にいつでもお聞きください。"
          />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <FaqAccordion items={faqItems} />
        </AnimatedSection>
      </div>
    </section>
  )
}
