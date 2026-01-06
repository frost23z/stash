---
sidebar_position: 1
sidebar_label: Git
description: A comprehensive guide to Git—from foundational concepts to advanced workflows.
---

# Git

Git is a **distributed version control system** that tracks changes to files as a series of **snapshots**. Unlike other VCS tools, Git's underlying design is built on a **Directed Acyclic Graph (DAG)** of content-addressed objects.

:::tip Key Insight
Git's interface may seem complex, but its underlying data model is elegant. Understanding the data model transforms commands from mysterious incantations into logical operations on a graph.
:::

## Git vs GitHub

A common source of confusion:

| Aspect              | Git                        | GitHub                          |
| ------------------- | -------------------------- | ------------------------------- |
| **Type**            | Version control system     | Git repository hosting platform |
| **Runs on**         | Local machine              | Cloud / web                     |
| **Internet needed** | No                         | Yes                             |
| **Main use**        | Commits, branches, history | Collaboration, pull requests    |
| **Ownership**       | Open-source project        | Company (owned by Microsoft)    |
| **Alternatives**    | Mercurial                  | GitLab, Bitbucket               |

Git is the _tool_. GitHub (and GitLab, Bitbucket) are _platforms_ that host Git repositories and add collaboration features.

## How to Use This Guide

**If you're new to Git**: Start with [Version Control](./vcs.md), then proceed through the concepts in order. Understanding the data model makes everything else click.

**If you know Git basics**: Jump to the section you need. Each topic is self-contained enough to reference independently.

**If you're in trouble**: Go straight to [Emergency Recovery](./oh-shit.md) for quick solutions.

import DocCardList from '@theme/DocCardList';

<DocCardList />
