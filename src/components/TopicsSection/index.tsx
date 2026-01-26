import Link from '@docusaurus/Link'
import type { ReactNode } from 'react'

import styles from './styles.module.css'

type TopicCardProps = {
    title: string
    description: string
    icon: string
    href: string
    tag: string
}

function TopicCard({ title, description, icon, href, tag }: TopicCardProps) {
    return (
        <Link to={href} className={styles.topicCard}>
            <div className={styles.topicIcon}>{icon}</div>
            <div className={styles.topicContent}>
                <span className={styles.topicTag}>{tag}</span>
                <h3 className={styles.topicTitle}>{title}</h3>
                <p className={styles.topicDescription}>{description}</p>
            </div>
            <span className={styles.topicArrow}>→</span>
        </Link>
    )
}

const topics: TopicCardProps[] = [
    {
        title: 'Git',
        description:
            "From data model to advanced workflows. Understand Git, don't just memorize commands.",
        icon: '󰊢',
        href: '/docs/git',
        tag: 'Version Control'
    },
    {
        title: 'Java',
        description:
            'Core concepts, OOP, collections, streams, and more. Comprehensive Java reference.',
        icon: '',
        href: '/docs/java',
        tag: 'Programming'
    },
    {
        title: 'Blog',
        description:
            'Discoveries, experiments, and lessons learned along the way.',
        icon: '󰖟',
        href: '/blog',
        tag: 'Writing'
    }
]

export default function TopicsSection(): ReactNode {
    return (
        <section className={styles.topics}>
            <div className={styles.topicsHeader}>
                <h2>Explore Topics</h2>
                <p>Dive into organized notes and documentation</p>
            </div>
            <div className={styles.topicsGrid}>
                {topics.map((topic) => (
                    <TopicCard key={topic.title} {...topic} />
                ))}
            </div>
        </section>
    )
}
