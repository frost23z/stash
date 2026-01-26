import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import HeroSection from '@site/src/components/HeroSection'
import QuoteSection from '@site/src/components/QuoteSection'
import TopicsSection from '@site/src/components/TopicsSection'
import Layout from '@theme/Layout'
import type { ReactNode } from 'react'

import styles from './index.module.css'

export default function Home(): ReactNode {
    const { siteConfig } = useDocusaurusContext()
    return (
        <Layout
            title={siteConfig.title}
            description="Personal knowledge base - programming notes, experiments and discoveries"
        >
            <main className={styles.main}>
                <HeroSection />
                <TopicsSection />
                <QuoteSection />
            </main>
        </Layout>
    )
}
