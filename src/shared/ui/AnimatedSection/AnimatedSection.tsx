import type { ReactNode, CSSProperties } from 'react'
import { useIntersectionObserver } from '@/shared/lib/useIntersectionObserver'
import styles from './AnimatedSection.module.css'

type AnimationType = 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight'

interface AnimatedSectionProps {
  children: ReactNode
  animation?: AnimationType
  delay?: number
  className?: string
  // as prop kept simple — always renders a div for ref compatibility
}

export function AnimatedSection({
  children,
  animation = 'fadeUp',
  delay = 0,
  className,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>()

  const style: CSSProperties = {
    transitionDelay: `${delay}ms`,
  }

  return (
    <div
      ref={ref}
      className={[
        styles.root,
        styles[animation],
        isVisible ? styles.visible : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    >
      {children}
    </div>
  )
}
