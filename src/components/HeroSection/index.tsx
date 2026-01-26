import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import type { ReactNode } from 'react'

import styles from './styles.module.css'

export default function HeroSection(): ReactNode {
    const { siteConfig } = useDocusaurusContext()
    return (
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <div className={styles.heroText}>
                    <span className={styles.greeting}>~/stash</span>
                    <h1 className={styles.title}>
                        {siteConfig.title}
                        <span className={styles.cursor}>_</span>
                    </h1>
                    <p className={styles.tagline}>{siteConfig.tagline}</p>
                    <p className={styles.description}>
                        A personal knowledge base for programming notes,
                        experiments, and discoveries. Built for learning,
                        organized for reference.
                    </p>
                    <div className={styles.actions}>
                        <Link className={styles.primaryBtn} to="/docs/git">
                            <span className={styles.btnIcon}>→</span>
                            Start Reading
                        </Link>
                        <Link className={styles.secondaryBtn} to="/docs/about">
                            About this site
                        </Link>
                    </div>
                </div>
                <div className={styles.heroVisual}>
                    <div className={styles.terminal}>
                        <div className={styles.terminalHeader}>
                            <span className={styles.dot} data-color="red" />
                            <span className={styles.dot} data-color="yellow" />
                            <span className={styles.dot} data-color="green" />
                            <span className={styles.terminalTitle}>
                                knowledge.sh
                            </span>
                        </div>
                        <div className={styles.terminalBody}>
                            <code>
                                <span className={styles.prompt}>$</span> cat
                                topics.txt
                                <br />
                                <span className={styles.output}>├── git/</span>
                                <br />
                                <span className={styles.output}>├── java/</span>
                                <br />
                                <span className={styles.output}>
                                    ├── linux/
                                </span>
                                <br />
                                <span className={styles.output}>
                                    └── ...more
                                </span>
                                <br />
                                <br />
                                <span className={styles.prompt}>$</span> grep -r
                                &quot;learning&quot;
                                <br />
                                <span className={styles.success}>
                                    ✓ Found 100+ notes
                                </span>
                                <br />
                                <span className={styles.prompt}>$</span>
                                <span className={styles.cursor}>_</span>
                            </code>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
