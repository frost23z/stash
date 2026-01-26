import type { ReactNode } from 'react'

import styles from './styles.module.css'

export default function QuoteSection(): ReactNode {
    return (
        <section className={styles.quote}>
            <blockquote>
                <p>
                    &ldquo;The best time to document something is when you learn
                    it. The second best time is now.&rdquo;
                </p>
            </blockquote>
        </section>
    )
}
