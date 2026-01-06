---
sidebar_position: 3
sidebar_label: Why Git?
description: What makes Git different, and why it has become the industry standard for version control.
---

# Why Git?

Git is a distributed version control system created by Linus Torvalds in 2005 to manage Linux kernel development. Today, it's the de facto standard for version control—but _why_?

## Git's Design Philosophy

Git was built with specific priorities that set it apart from every VCS that came before:

### 1. Speed

Git operations are _fast_. Branching, committing, merging—all happen in milliseconds because **almost every operation is local**. There's no network latency.

- Browse history? Git reads directly from your local database—instant
- Compare versions from a month ago? Local diff calculation, no server round-trip
- Commit changes? Writes to local disk, not across a network

This also means there's very little you can't do offline. Commit on an airplane, browse history without WiFi, work from anywhere—then sync when convenient.

### 2. Data Integrity

**Everything in Git is checksummed** before it's stored and is then referred to by that checksum. It's impossible to change the contents of any file or directory without Git knowing about it.

Git uses **SHA-1 hashes**—a 40-character hexadecimal string calculated from the contents of a file or directory structure:

```text
24b9da6552252987aa493b52f8696cd6d3b00373
```

:::note SHA-256 Transition
Git is transitioning to SHA-256 for improved security. SHA-1 remains the default, but SHA-256 support is available in Git 2.29+ with the `--object-format=sha256` flag during repository initialization.
:::

You'll see these hash values everywhere in Git because it stores everything by the hash value of its contents, not by filename. This means:

- You can't lose information in transit or get file corruption without Git detecting it
- History is tamper-evident—you can trust it's authentic
- Identical content always produces identical hashes (automatic deduplication)

### 3. Distributed Architecture

Every clone is a **complete repository with full history**. You're not checking out files—you're copying the _entire project history_. This means:

- **Work offline** with full functionality—commits, branches, history, everything
- **No single point of failure**—if the server dies, any clone can restore it
- **Multiple backups by design**—every developer has the complete project
- **Flexible workflows**—centralized, feature-branch, forking—Git supports them all

### 4. Non-linear Development

Git makes branching cheap and merging smart. Branches are **lightweight** (just a 41-byte pointer to a commit) and switching is instantaneous. This encourages:

- Create branches for every feature, experiment, or idea
- Multiple people working on different branches simultaneously
- Merge or discard branches freely—the cost is near zero

## Git vs. Other Systems

| Aspect           | Centralized (SVN)   | Distributed (Git) |
| ---------------- | ------------------- | ----------------- |
| **Operations**   | Require server      | Local (fast)      |
| **Offline work** | Limited             | Full capability   |
| **Branching**    | Expensive           | Free              |
| **Failure mode** | Server = everything | Redundant copies  |
| **History**      | On server only      | On every clone    |

### Notable Alternatives

| System                    | Type        | Best For                                                |
| ------------------------- | ----------- | ------------------------------------------------------- |
| **Subversion (SVN)**      | Centralized | Teams needing strict access control, large binary files |
| **Mercurial**             | Distributed | Simpler CLI than Git, similar capabilities              |
| **Perforce (Helix Core)** | Centralized | Game dev, massive repos, enterprise scale               |

Git isn't universally "better"—but for most teams, its speed, flexibility, and ecosystem make it the pragmatic choice.

## The Mental Model

Understanding Git requires shifting how you think about version control.

:::tip Key Insight
Git is essentially a **content-addressed filesystem** with a version control interface on top. Every object (file, directory, commit) is stored by its SHA-1 hash.
:::

### Snapshots, Not Differences

This is an important distinction between Git and nearly all other VCSs.

**Most VCS systems** (CVS, Subversion, Perforce) store information as a list of file-based changes. They think of data as a set of files and the changes (deltas) made to each file over time:

```text
        Base     Δ1      Δ2      Δ3
File A:  ████ → +██ → -█  → +███
File B:  ███  →     → +█  →
File C:  ██   → +█  →     → -█
```

**Git thinks differently.** Instead of deltas, Git takes a snapshot of what all your files look like at that moment and stores a reference to that snapshot:

```text
Version 1    Version 2    Version 3    Version 4
┌───────┐   ┌───────┐   ┌───────┐   ┌───────┐
│ A1    │   │ A2    │   │ A2    │   │ A3    │
│ B1    │   │ B1    │   │ B2    │   │ B2    │
│ C1    │   │ C2    │   │ C2    │   │ C3    │
└───────┘   └───────┘   └───────┘   └───────┘
    ↑            ↑            ↑            ↑
 commit      commit       commit       commit
```

To be efficient, if files have not changed, Git doesn't store the file again—just a link to the previous identical file it has already stored. Git thinks about its data more like a **stream of snapshots**.

This makes Git more like a mini filesystem with incredibly powerful tools built on top.

### History as a Graph

Git history is a **Directed Acyclic Graph (DAG)** where:

- **Nodes** = Commits (snapshots)
- **Edges** = Parent-child relationships

```text
o ← o ← o ← o ← o  (main)
        ↖
         o ← o  (feature)
```

Each commit points to its parent(s), creating an immutable chain. This structure enables powerful operations like branching, merging, and rebasing.

### The Three States

This is the main thing to remember about Git. Your files can reside in three states:

| State         | Meaning                                            |
| ------------- | -------------------------------------------------- |
| **Modified**  | Changed the file but not committed to database yet |
| **Staged**    | Marked a modified file to go into your next commit |
| **Committed** | Data is safely stored in your local database       |

This leads us to the three main sections of a Git project:

| Section               | Location        | Purpose                                          |
| --------------------- | --------------- | ------------------------------------------------ |
| **Working Directory** | Your filesystem | Single checkout of one version; edit files here  |
| **Staging Area**      | `.git/index`    | Stores what will go into your next commit        |
| **Git Directory**     | `.git/`         | Metadata and object database; the important part |

```text
Working Directory    Staging Area       Git Directory
      │                  │                   │
      │    git add       │    git commit     │
      ├────────────────→├─────────────────→│
      │                  │                   │
     edit             stage              commit
```

**The basic Git workflow:**

1. You **modify** files in your working directory
2. You selectively **stage** just those changes you want in your next commit
3. You **commit**, which takes the staged files and stores that snapshot permanently

This staging area is unique to Git and lets you:

- Commit only some changes from a file
- Review exactly what will be committed
- Build commits deliberately, not accidentally

## Core Concepts at a Glance

| Concept        | What It Is                                    |
| -------------- | --------------------------------------------- |
| **Repository** | The `.git` folder containing all history      |
| **Commit**     | A snapshot of your project at a point in time |
| **Branch**     | A movable pointer to a commit                 |
| **HEAD**       | Pointer to current branch/commit              |
| **Remote**     | Reference to a repository elsewhere           |
| **Index**      | Staging area - buffer before commit           |
| **Tag**        | Fixed pointer to a specific commit            |

## Why Git Won

### Git Generally Only Adds Data

When you do actions in Git, nearly all of them only **add** data to the Git database. It's hard to get the system to do anything that is not undoable or to make it erase data.

You can lose or mess up changes you haven't committed yet, but after you commit a snapshot into Git, it is very difficult to lose—especially if you regularly push to another repository.

This makes using Git a joy because you can experiment without the danger of severely screwing things up.

### The Full Picture

1. **Performance**: Branching and merging are trivial operations
2. **Safety**: Distributed means redundant; checksums mean verifiable
3. **Flexibility**: Supports any workflow—centralized, feature-branch, forking
4. **Ecosystem**: GitHub, GitLab, Bitbucket—Git enables modern development
5. **Community**: Massive adoption means abundant resources and tooling

## The Learning Curve

Git has a reputation for being difficult. This is fair—but the difficulty comes from learning Git _commands_ without understanding Git's _model_.

Once you understand:

- Objects (blobs, trees, commits)
- References (branches, tags, HEAD)
- The three trees

...commands become intuitive. They're just operations on this data structure.

:::info The Path Forward
The next section covers Git's data model in depth. Understanding this transforms Git from a collection of mysterious commands into a logical system you can reason about.
:::

## Resources

- [Pro Git Book](https://git-scm.com/book/en/v2) – Comprehensive and free
- [Learn Git Branching](https://learngitbranching.js.org/) – Interactive visualization
- [Git from the Bottom Up](https://jwiegley.github.io/git-from-the-bottom-up/) – Deep dive into internals
