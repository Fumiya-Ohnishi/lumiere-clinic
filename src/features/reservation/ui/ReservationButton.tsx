import { Button } from '@/shared/ui/Button'
import styles from './ReservationButton.module.css'

interface ReservationButtonProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'outline'
  label?: string
}

export function ReservationButton({
  size = 'md',
  variant = 'primary',
  label = '無料カウンセリング予約',
}: ReservationButtonProps) {
  const handleClick = () => {
    // 予約フォームへのスクロールまたは外部リンクへの遷移
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className={styles.wrapper}>
      <Button variant={variant} size={size} onClick={handleClick}>
        {label}
      </Button>
      <span className={styles.note}>初回カウンセリング無料 / 完全予約制</span>
    </div>
  )
}
