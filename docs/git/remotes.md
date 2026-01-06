---
sidebar_position: 7
sidebar_label: Working with Remotes
description: Collaborating through remote repositories—fetching, pulling, pushing, and fork workflows.
---

# Working with Remotes

Remotes are references to repositories hosted elsewhere—on the Internet, on your network, or even on your local machine. Git is distributed, meaning every clone is a full repository that can connect to other repositories.

:::tip Understanding Remote Tracking Branches
When you clone a repository, Git automatically creates **remote tracking branches** like `origin/main`. These are local references that track the state of branches on the remote. They update when you `fetch`, but you can't directly check them out—they're bookmarks showing where the remote was last time you talked to it.
:::

## Remote Basics

```bash
# List remotes
git remote
git remote -v                       # With URLs

# Add remote
git remote add origin <url>
git remote add upstream <url>       # Common for forks

# Remove remote
git remote remove <name>

# Rename remote
git remote rename <old> <new>

# Change remote URL
git remote set-url origin <new-url>

# Show remote details
git remote show origin
```

## Fetching

Fetch downloads commits, files, and refs from a remote repository into your local repo—**without merging anything**.

```bash
# Fetch from origin (default remote)
git fetch

# Fetch from specific remote
git fetch <remote>

# Fetch all remotes
git fetch --all

# Fetch and remove stale remote-tracking branches
git fetch --prune
```

**After fetch:**

- Remote tracking branches are updated (`origin/main`)
- Your local branches are **unchanged**
- You can inspect what's new before merging

```bash
# See what changed on remote
git log HEAD..origin/main           # Commits on remote not in local
git diff main origin/main           # Actual differences
```

:::tip Why Use Fetch?
Use `git fetch` when:

- You want to see what others have done before merging
- You expect conflicts and want to resolve them carefully
- You're about to lose network connectivity and want to update tracking branches first
  :::

## Pulling

`git pull` is essentially `git fetch` followed by `git merge` (or `git rebase` if configured).

```bash
# Pull current branch (fetch + merge)
git pull

# Pull with rebase instead of merge (cleaner history)
git pull --rebase

# Pull specific branch
git pull origin main
```

**When pull might fail:**

- You have uncommitted changes that conflict with incoming changes
- Always run `git status` before pulling
- Either commit, stash, or discard local changes first

:::tip Configure Pull to Rebase by Default
Many developers prefer rebase for cleaner history:

```bash
git config --global pull.rebase true
```

This avoids unnecessary merge commits when you're just catching up with the remote.
:::

:::info Fetch vs Pull
| Operation | What it does | When to use |
|-----------|--------------|-------------|
| `fetch` | Downloads changes, updates remote tracking branches | When you want to inspect before merging |
| `pull` | Fetches AND merges/rebases | When you're ready to integrate changes |

`git pull` is the most common way to update your repository, but `git fetch` gives you more control.
:::

## Pushing

Push uploads your local commits to the remote. By default, `git push` only updates the corresponding branch on the remote.

```bash
# Push current branch
git push

# Push to specific remote/branch
git push origin main

# Push and set upstream (first push of new branch)
git push -u origin feature
git push --set-upstream origin feature

# Push all branches
git push --all

# Push tags
git push --tags
```

### Force Pushing (Careful!)

Force push overwrites the remote branch with your local version. This is **dangerous** on shared branches because it rewrites history.

```bash
# Force push (DANGEROUS - overwrites remote)
git push --force
git push -f

# Force with lease (SAFER - fails if remote changed)
git push --force-with-lease
```

:::caution Limitation of --force-with-lease
`--force-with-lease` only protects against changes you haven't fetched. If you run `git fetch` followed by `git push --force-with-lease`, you could still overwrite a colleague's work because your local tracking ref is now up-to-date. The safest approach is `--force-with-lease=<ref>:<expected-value>` or simply avoiding force push on shared branches.
:::

:::warning When Force Push Goes Wrong
Imagine you and a colleague both have the same branch. They push a commit you don't have. If you force push, their commit is **lost** on the remote.

When they pull, Git may:

- Restore the "deleted" commit (undoing your force push)
- Create confusing duplicate history
- Fail with cryptic errors

**Rule: Never force push to shared branches!** Use `--force-with-lease` as a safety net—it fails if the remote has commits you haven't fetched.
:::

:::tip Best Practice

- Force push is fine on **your own feature branches** before they're merged
- Use `--force-with-lease` instead of `--force` as a habit
- Never force push to `main`, `master`, or any shared branch
  :::

## Tracking Branches

Local branches can track remote branches:

```bash
# Set upstream for existing branch
git branch --set-upstream-to=origin/main

# See tracking info
git branch -vv

# Create branch tracking remote
git checkout --track origin/feature
git checkout feature                # Auto-tracks if remote exists
```

## Cloning

```bash
# Basic clone
git clone <url>

# Clone to specific directory
git clone <url> <directory>

# Clone specific branch
git clone -b <branch> <url>

# Shallow clone (latest commit only)
git clone --depth 1 <url>

# Clone with submodules
git clone --recurse-submodules <url>
```

:::info Fork vs Clone: What's the Difference?

| Aspect             | Fork                             | Clone                          |
| ------------------ | -------------------------------- | ------------------------------ |
| **What it is**     | Copy of repo _on GitHub/GitLab_  | Copy of repo _on your machine_ |
| **Where it lives** | Remote server (your account)     | Local machine                  |
| **Connection**     | Linked to original repo          | Independent copy               |
| **Use case**       | Contributing to others' projects | Working on a project locally   |
| **Git command?**   | No (platform feature)            | Yes (`git clone`)              |

**Typical open source workflow:**

1. **Fork** the project on GitHub (creates a copy in your account)
2. **Clone** your fork to your machine
3. Make changes locally
4. Push to your fork
5. Create a Pull Request to the original repo
   :::

## Working with Forks

Common workflow for contributing to open source:

```bash
# 1. Fork on GitHub (web UI - click "Fork" button)

# 2. Clone YOUR fork (not the original)
git clone <your-fork-url>

# 3. Add upstream remote (the original repo)
git remote add upstream <original-repo-url>

# 4. Verify remotes
git remote -v
# origin    https://github.com/YOU/repo.git (your fork)
# upstream  https://github.com/ORIGINAL/repo.git (original)

# 5. Keep your fork synced with upstream
git fetch upstream
git checkout main
git merge upstream/main
git push origin main                # Update your fork

# 6. Create a feature branch for your work
git checkout -b my-feature

# 7. Make changes, commit, push to YOUR fork
git push -u origin my-feature

# 8. Create Pull Request (web UI)
```

:::tip Contributing Guidelines
Before contributing to any project:

1. **Read `CONTRIBUTING.md`** - Most projects have contribution guidelines
2. **Check open issues** - Someone may already be working on your idea
3. **Follow coding style** - Match the project's existing conventions
4. **Write good commit messages** - Clear, descriptive, present tense
5. **Keep PRs focused** - One feature/fix per pull request

**Resources:**

- [GitHub's guide to contributing](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project)
- [Open Source Guides](https://opensource.guide/)
  :::

## Remote Branch Management

### Viewing Branches

```bash
# List remote branches
git branch -r

# List all branches (local and remote)
git branch -a

# See tracking relationships
git branch -vv
```

### Creating and Tracking

```bash
# Push new local branch to remote
git push -u origin feature            # -u sets upstream

# Check out a remote branch locally
git checkout -b local-name origin/remote-name
git checkout --track origin/feature   # Same name locally
git checkout feature                  # Auto-tracks if unique
```

### Renaming Branches

```bash
# Rename local branch
git branch -m old-name new-name
git branch -m new-name                # Rename current branch

# Rename remote branch (delete old, push new)
git push origin --delete old-name
git push -u origin new-name

# After someone renames a remote branch, update your local
git branch -m old-name new-name
git fetch origin
git branch -u origin/new-name new-name
git remote set-head origin -a
```

### Deleting Branches

```bash
# Delete local branch
git branch -d feature                 # Safe (must be merged)
git branch -D feature                 # Force (even if not merged)

# Delete remote branch
git push origin --delete feature
git push origin :feature              # Shorthand

# Clean up: remove local refs to deleted remote branches
git remote prune origin
git fetch --prune                     # Prune during fetch

# Configure auto-prune on fetch
git config --global fetch.prune true
```

:::warning Deleting Branches

- Always switch to a different branch before deleting (`git checkout main`)
- `git branch -d` is safe—it won't delete unmerged work
- `git branch -D` is destructive—use carefully
- Remote deletion is immediate and affects all collaborators
  :::

## Synchronization Patterns

### Simple (Solo/Small Team)

```bash
git pull
# work...
git add .
git commit -m "message"
git push
```

### With Rebase (Clean History)

```bash
git fetch
git rebase origin/main
# work...
git add .
git commit -m "message"
git push
```

### Feature Branch

```bash
# Start feature
git checkout -b feature main

# Work on feature
git add .
git commit -m "message"

# Update with main
git fetch
git rebase origin/main

# Push feature
git push -u origin feature

# After merge, cleanup
git checkout main
git pull
git branch -d feature
git push origin --delete feature
```
