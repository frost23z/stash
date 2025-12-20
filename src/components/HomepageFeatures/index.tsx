import Heading from '@theme/Heading'
import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './styles.module.css'

type FeatureItem = {
    title: string
    image: string
    description: ReactNode
}

const FeatureList: FeatureItem[] = [
    {
        title: 'Learning Notes',
        image: require('@site/static/img/notepad.png').default,
        description: (
            <>
                Documentation on Java, Linux, web development, and more.
                Organized notes from courses, books, and practical experience.
            </>
        )
    },
    {
        title: 'System Configuration',
        image: require('@site/static/img/settings.png').default,
        description: (
            <>
                How I set up and customize my development environment. Terminal
                configs, editor settings, and workflow optimizations.
            </>
        )
    },
    {
        title: 'Experiments & Discoveries',
        image: require('@site/static/img/scientific.png').default,
        description: (
            <>
                Things I try, test, and explore. Interesting findings, useful
                resources, and lessons learned along the way.
            </>
        )
    }
]

function Feature({ title, image, description }: FeatureItem) {
    return (
        <div className={clsx('col col--4')}>
            <div className="text--center">
                <img src={image} className={styles.featureSvg} alt={title} />
            </div>
            <div className="text--center padding-horiz--md">
                <Heading as="h3">{title}</Heading>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default function HomepageFeatures(): ReactNode {
    return (
        <section className={styles.features}>
            <div className="container">
                <div className="row">
                    {FeatureList.map((props, idx) => (
                        <Feature key={idx} {...props} />
                    ))}
                </div>
            </div>
        </section>
    )
}
