import type { ReactNode } from 'react'
import styles from './SectionTitle.module.css'

interface SectionTitleProps {
  en: string
  ja: string
  sub?: ReactNode
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionTitle({
  en,
  ja,
  sub,
  align = 'center',
  light = false,
}: SectionTitleProps) {
  return (
    <div
      className={[
        styles.root,
        styles[align],
        light ? styles.light : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={styles.en}>{en}</span>
      <h2 className={styles.ja}>{ja}</h2>
      {sub && <p className={styles.sub}>{sub}</p>}
      <span className={styles.line} aria-hidden="true" />
    </div>
  )
}
