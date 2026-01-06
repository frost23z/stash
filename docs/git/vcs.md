---
sidebar_position: 1
sidebar_label: Version Control Systems
description: What is version control, why it matters, and the evolution from local to distributed systems.
---

# Version Control Systems

## What is Version Control?

Version control is the practice of tracking and managing changes to files over time. It answers fundamental questions every developer asks:

- What changed?
- Who changed it?
- When did it change?
- Why was it changed?
- Can I undo it?

:::tip The Core Insight
Version control is not about files—it's about **change history**. Every modification is recorded, creating a complete timeline of your project's evolution.
:::

## Key Terminology

Before diving deeper, let's establish core terms:

| Term           | Definition                                                                                            |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| **Repository** | A storage location containing all files, history, and metadata for a project (includes `.git` folder) |
| **Commit**     | A snapshot of your project at a specific point in time                                                |
| **Branch**     | An independent line of development, allowing parallel work                                            |
| **Merge**      | Combining changes from one branch into another                                                        |
| **Clone**      | Creating a complete copy of a repository (including full history)                                     |
| **Remote**     | A repository hosted elsewhere (server, cloud) that you sync with                                      |

:::info Repository = Project
A repository represents **one project**. Usually, each project has one repo. A repo is a normal project directory **with a hidden `.git` folder** that stores Git's tracking and version history data.
:::

## The Problem Version Control Solves

Without version control, developers resort to desperate measures:

```text
project/
├── code_final.js
├── code_final_v2.js
├── code_final_v2_REAL.js
├── code_final_v2_REAL_fixed.js
└── code_final_v2_REAL_fixed_USE_THIS.js
```

This approach is **incredibly error prone**:

- **Easy to forget** which directory you're in and write to the wrong file
- **Easy to overwrite** files you don't mean to
- **No history** – You can't see what changed between versions
- **No context** – Why was this change made? Who made it?
- **No collaboration** – Two people can't work on the same files
- **No safety** – One accidental deletion loses work permanently

Version control systems solve all of these problems systematically.

:::note Real-World Impact
If you are a graphic or web designer and want to keep every version of an image or layout (which you would most certainly want to), a VCS is indispensable. It allows you to revert files to a previous state, compare changes over time, see who last modified something, and recover from mistakes. You get all this for very little overhead.
:::

## Core Concepts

Every Version Control System (VCS) is built around a small set of foundational capabilities that enable safe, scalable software development:

### 1. History Tracking

A VCS records every change made to the codebase, creating a complete and permanent history. Each change captures:

- **What**: The exact changes made
- **Who**: The author's identity
- **When**: Timestamp of the change
- **Why**: A message explaining the purpose

This creates an audit trail—you can always understand how the code reached its current state.

### 2. Branching

Branching allows developers to work on multiple tasks in parallel without interfering with one another. Each branch represents an independent line of development that can evolve safely in isolation.

```mermaid
gitGraph
    commit id: "main-1"
    commit id: "main-2"
    branch develop
    checkout develop
    commit id: "dev-1"
    commit id: "dev-2"
    checkout main
    commit id: "main-3"
    commit id: "main-4"
    merge develop
    commit id: "main-5"
    commit id: "main-6"
```

Branches let you:

- Develop features in isolation
- Experiment without risking stable code
- Maintain multiple release or support versions
- Collaborate in parallel without conflicts
- Merge completed work back when ready

### 3. Collaboration

A VCS is designed for teams. It allows multiple contributors to work on the same codebase while maintaining consistency and control. Allows contributors to:

- See what others have changed
- Resolve conflicts when changes overlap
- Review changes before accepting them

## VCS vs SCM: A Note on Terminology

You'll often see **Version Control System (VCS)** and **Source Control Management (SCM)** used interchangeably. They're related but distinct:

| Term    | Scope      | Focus                                                         |
| ------- | ---------- | ------------------------------------------------------------- |
| **VCS** | Tool       | Tracking file changes, branching, merging                     |
| **SCM** | Discipline | VCS + workflows, policies, access control, release management |

**VCS** answers: _"What changed, when, and by whom?"_

**SCM** answers: _"How do we govern and deliver source code safely?"_

In practice: Git is a VCS. GitHub/GitLab/Bitbucket provide SCM by adding workflows, permissions, and integrations on top of Git.

:::note
At scale (enterprise, regulated environments), this distinction matters. For most developers, the terms are used loosely—but knowing the difference signals technical maturity.
:::

## Evolution of Version Control

Version control has evolved through three generations, each solving problems left by its predecessor:

### Local Version Control

Many people's version-control method of choice is to copy files into another directory (perhaps a time-stamped directory, if they're clever). This approach is very common because it is so simple, but it is also incredibly error prone.

To deal with this issue, programmers long ago developed **local VCS tools** that had a simple database keeping all the changes to files under revision control.

```mermaid
flowchart TB
    subgraph computer["🖥️ Your Computer"]
        subgraph db["Version Database"]
            direction TB
            v1["v1"]
            v2["v2"]
            v3["v3"]
        end
        files["Working Files"]
    end
    db <--> files
    v1 --> v2 --> v3
    linkStyle 1 stroke:none,stroke-height:5px
    linkStyle 2 stroke:none,stroke-height:5px
    style computer fill:none,color:none
    style db fill:none,color:none
```

**How RCS worked**: One popular tool was RCS (Revision Control System), still distributed with many computers today. RCS works by keeping **patch sets** (the differences between files) in a special format on disk; it can then re-create what any file looked like at any point in time by adding up all the patches.

**Limitation**: No collaboration. The entire history exists only on your machine. If your disk fails, you lose everything.

### Centralized Version Control (CVCS)

To enable collaboration, centralized systems introduced a single server that holds the complete history. Developers "check out" files from this central place, work locally, and commit back.

```mermaid
flowchart TB
    subgraph server["🖥️ Central Server"]
        repo[("Complete History
        v1, v2, v3...")]
    end

    subgraph clients["Developers"]
        c1["👤 Alice
        (working copy)"]
        c2["👤 Bob
        (working copy)"]
        c3["👤 Carol
        (working copy)"]
    end

    repo <--> c1
    repo <--> c2
    repo <--> c3

    style server fill:none,color:none,stroke:none
    style clients fill:none,color:none
```

**Examples**: CVS, Subversion (SVN), Perforce

**Benefits**:

- Everyone knows to a certain degree what everyone else on the project is doing
- Administrators have fine-grained control over who can do what
- Far easier to administer than dealing with local databases on every client
- Single source of truth for the codebase

**Limitations**:

- **Single point of failure**: If the server goes down for an hour, during that hour nobody can collaborate at all or save versioned changes to anything they're working on
- **Data loss risk**: If the hard disk the central database is on becomes corrupted, and proper backups haven't been kept, you lose absolutely everything—the entire history of the project except whatever single snapshots people happen to have on their local machines
- **Network dependent**: Most operations require connectivity
- **Slower**: Every commit, diff, and log query hits the network

### Distributed Version Control (DVCS)

In a DVCS, clients don't just check out the latest snapshot of the files; rather, they **fully mirror the repository**, including its full history. Every clone is a complete backup.

```text
┌─────────────────┐     ┌─────────────────┐
│   Developer A   │     │   Developer B   │
│ ┌─────────────┐ │     │ ┌─────────────┐ │
│ │  Complete   │ │ ←─→ │ │  Complete   │ │
│ │  History    │ │     │ │  History    │ │
│ └─────────────┘ │     │ └─────────────┘ │
└────────┬────────┘     └────────┬────────┘
         │                       │
         └───────────┬───────────┘
                     │
              ┌──────▼──────┐
              │   Server    │
              │ (Complete   │
              │  History)   │
              └─────────────┘
```

**Examples**: Git, Mercurial, Darcs

**The Key Difference**: If any server dies, and these systems were collaborating via that server, any of the client repositories can be copied back up to the server to restore it. Every clone is really a full backup of all the data.

**Benefits**:

- **Speed**: Commits, diffs, logs are all local—nearly instantaneous
- **Offline work**: Full functionality without network. Commit on an airplane, sync when you land
- **Redundancy**: Every clone is a complete backup. No single point of failure
- **Flexibility**: Supports any workflow—centralized, feature-branch, forking, hierarchical
- **Branching**: Cheap and fast, encourages experimentation without risk
- **Multiple remotes**: Work with several remote repositories simultaneously within the same project

:::tip Why This Matters
In a DVCS, you can commit, branch, merge, and view the entire project history on an airplane with no internet. The server is just another peer—convenient for collaboration, but not essential for your local work. This fundamentally changes how developers work.
:::

## Why Version Control Matters

### For Individual Developers

- **Fearless experimentation**: Try anything; you can always revert
- **Time travel**: Go back to any previous state
- **Documentation**: Commit messages explain why code exists
- **Backup**: Your history is preserved

### For Teams

- **Parallel development**: Multiple features simultaneously
- **Code review**: Review changes before merging
- **Accountability**: Know who changed what and when
- **Conflict resolution**: Systematic handling of overlapping changes

### For Organizations

- **Compliance**: Complete audit trail
- **Release management**: Tag and track releases
- **Continuous integration**: Automated testing on changes
- **Disaster recovery**: Multiple complete copies exist

## Key Takeaways

1. **Version control tracks changes**, not just files
2. **Branching enables parallel work** without interference
3. **History provides context** for why code exists
4. **Distributed VCS** gives each developer full autonomy
5. **Git is a DVCS** that has become the industry standard

The next section explores why Git specifically has become the dominant version control system.
