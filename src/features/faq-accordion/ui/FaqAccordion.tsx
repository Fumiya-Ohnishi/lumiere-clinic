import { useState } from 'react'
import styles from './FaqAccordion.module.css'

interface FaqItem {
  id: string
  question: string
  answer: string
}

interface FaqAccordionProps {
  items: FaqItem[]
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div className={styles.root}>
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div
            key={item.id}
            className={[styles.item, isOpen ? styles.open : '']
              .filter(Boolean)
              .join(' ')}
          >
            <button
              className={styles.trigger}
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
            >
              <span className={styles.qMark}>Q</span>
              <span className={styles.question}>{item.question}</span>
              <span className={styles.icon} aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <div
              className={styles.body}
              style={{ maxHeight: isOpen ? '400px' : '0px' }}
            >
              <div className={styles.answer}>
                <span className={styles.aMark}>A</span>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
