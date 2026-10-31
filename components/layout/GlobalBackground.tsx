import styles from './GlobalBackground.module.css'

const verticalLines = Array.from({ length: 13 }, (_, index) => index)
const horizontalLines = Array.from({ length: 9 }, (_, index) => index)
const noiseMarks = Array.from({ length: 8 }, (_, index) => index)

export default function GlobalBackground() {
  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.canvas}>
        <div className={styles.verticalGrid}>
          {verticalLines.map((line) => (
            <span key={line} className={styles.line} />
          ))}
        </div>
        <div className={styles.horizontalGrid}>
          {horizontalLines.map((line) => (
            <span key={line} className={styles.line} />
          ))}
        </div>
        <div className={styles.noise}>
          {noiseMarks.map((mark) => (
            <span key={mark} className={styles.mark} />
          ))}
        </div>
      </div>
    </div>
  )
}
