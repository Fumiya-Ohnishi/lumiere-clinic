import { doctors } from '@/entities/doctor'
import { SectionTitle } from '@/shared/ui/SectionTitle'
import { AnimatedSection } from '@/shared/ui/AnimatedSection'
import styles from './DoctorsSection.module.css'

export function DoctorsSection() {
  return (
    <section className={styles.root} id="doctors">
      <div className={styles.container}>
        <AnimatedSection>
          <SectionTitle
            en="Our Doctors"
            ja="ドクター紹介"
            sub="患者様お一人おひとりと誠実に向き合う、専門医チーム。"
            light
          />
        </AnimatedSection>

        <div className={styles.grid}>
          {doctors.map((doc, i) => (
            <AnimatedSection
              key={doc.id}
              animation={i === 0 ? 'slideLeft' : 'slideRight'}
              delay={i * 150}
            >
              <article className={styles.card}>
                {/* Abstract portrait */}
                <div className={styles.portrait}>
                  <div className={styles.portraitBg}>
                    <svg viewBox="0 0 240 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Head */}
                      <ellipse cx="120" cy="88" rx="52" ry="58" fill="url(#docGrad)" opacity="0.18" />
                      {/* Body */}
                      <path d="M65 195 Q70 155 120 153 Q170 155 175 195 L182 290 Q120 305 58 290 Z"
                        fill="url(#docGrad)" opacity="0.14" />
                      {/* Coat lines */}
                      <path d="M96 210 L90 290 M144 210 L150 290" stroke="url(#docStroke)" strokeWidth="1" opacity="0.4" />
                      <path d="M107 210 L120 230 L133 210" stroke="url(#docStroke)" strokeWidth="0.8" fill="none" opacity="0.3" />
                      {/* Head outline */}
                      <ellipse cx="120" cy="88" rx="49" ry="55" stroke="url(#docStroke)" strokeWidth="0.8" fill="none" />
                      <defs>
                        <radialGradient id="docGrad" cx="50%" cy="35%">
                          <stop offset="0%" stopColor={i === 0 ? '#C9A96E' : '#B8966A'} />
                          <stop offset="100%" stopColor="#E8D5B0" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="docStroke" x1="68" y1="30" x2="172" y2="298">
                          <stop stopColor="#C9A96E" stopOpacity="0.7" />
                          <stop offset="1" stopColor="#E8D5B0" stopOpacity="0.1" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className={styles.portraitRing} aria-hidden="true" />
                </div>

                <div className={styles.info}>
                  <div className={styles.nameBlock}>
                    <p className={styles.nameEn}>{doc.nameEn}</p>
                    <h3 className={styles.name}>{doc.name}</h3>
                    <p className={styles.title}>{doc.title}</p>
                  </div>

                  <div className={styles.specialties}>
                    {doc.specialties.map((s) => (
                      <span key={s} className={styles.specialty}>{s}</span>
                    ))}
                  </div>

                  <div className={styles.career}>
                    {doc.career.map((c) => (
                      <div key={c} className={styles.careerItem}>
                        <span className={styles.careerDot} aria-hidden="true" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>

                  <blockquote className={styles.message}>
                    <p>"{doc.message}"</p>
                  </blockquote>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
