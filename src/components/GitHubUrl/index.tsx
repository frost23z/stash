import React, { useEffect, useState } from 'react'
import { FaRegStar } from 'react-icons/fa'
import { GoRepoForked } from 'react-icons/go'
import { SiGithub } from 'react-icons/si'
import styles from './styles.module.css'

interface GitHubStats {
    stars: number
    forks: number
}

interface GitHubUrlProps {
    owner: string
    repo: string
    variant?: 'default' | 'sidebar'
}

function formatNumber(num: number): string {
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
    }
    return num.toString()
}

export default function GitHubUrl({
    owner,
    repo,
    variant = 'default'
}: GitHubUrlProps): React.ReactNode {
    const [stats, setStats] = useState<GitHubStats | null>(null)

    useEffect(() => {
        const cacheKey = `github-stats-${owner}-${repo}`
        const cached = sessionStorage.getItem(cacheKey)

        if (cached) {
            const { data, timestamp } = JSON.parse(cached)
            // Cache for 5 minutes
            if (Date.now() - timestamp < 5 * 60 * 1000) {
                setStats(data)
                return
            }
        }

        fetch(`https://api.github.com/repos/${owner}/${repo}`)
            .then((res) => res.json())
            .then((data) => {
                const statsData = {
                    stars: data.stargazers_count ?? 0,
                    forks: data.forks_count ?? 0
                }
                setStats(statsData)
                sessionStorage.setItem(
                    cacheKey,
                    JSON.stringify({
                        data: statsData,
                        timestamp: Date.now()
                    })
                )
            })
            .catch(() => {
                // Silently fail - stats just won't show
            })
    }, [owner, repo])

    const classNames = [
        styles.githubLink,
        variant === 'sidebar' ? styles.sidebar : ''
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <a
            href={`https://github.com/${owner}/${repo}`}
            target="_blank"
            rel="noopener noreferrer"
            className={classNames}
            data-variant={variant}
            aria-label="GitHub repository"
        >
            <SiGithub className={styles.icon} />

            <div className={styles.repoInfo}>
                <span className={styles.label}>GitHub</span>
                {stats && (
                    <ul className={styles.stats}>
                        <li className={styles.stat}>
                            <FaRegStar className={styles.statIcon} />
                            <div className={styles.statText}>
                                {formatNumber(stats.stars)}
                            </div>
                        </li>
                        <li className={styles.stat}>
                            <GoRepoForked className={styles.statIcon} />
                            <div className={styles.statText}>
                                {formatNumber(stats.forks)}
                            </div>
                        </li>
                    </ul>
                )}
            </div>
        </a>
    )
}
