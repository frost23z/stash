---
sidebar_position: 12
sidebar_label: Quick Reference
description: A concise command reference for common Git operations.
---

# Quick Reference

A condensed reference of essential Git commands. For detailed explanations, see the relevant sections.

## Setup

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --list --show-origin     # View all settings with sources
```

## Creating Repositories

```bash
git init                            # Initialize new repo
git clone <url>                     # Clone existing repo
git clone --depth 1 <url>           # Shallow clone
```

## Daily Workflow

```bash
git status                          # Check state
git add <file>                      # Stage file
git add .                           # Stage all changes
git add -p                          # Stage interactively
git commit -m "message"             # Commit with message
git commit -am "message"            # Stage tracked + commit
```

## Viewing Changes

```bash
git diff                            # Unstaged changes
git diff --staged                   # Staged changes
git diff <branch1>..<branch2>       # Between branches
git log --oneline --graph --all     # Visual history
git log -p <file>                   # History of file with diffs
git blame <file>                    # Who changed each line
git show <commit>                   # Commit details
```

## Branching

```bash
git branch                          # List branches
git branch <name>                   # Create branch
git switch <name>                   # Switch branch (Git 2.23+)
git switch -c <name>                # Create and switch
git branch -d <name>                # Delete (safe)
git branch -D <name>                # Delete (force)
git branch -m <old> <new>           # Rename branch
```

## Merging & Rebasing

```bash
git merge <branch>                  # Merge into current
git merge --no-ff <branch>          # Force merge commit
git rebase <branch>                 # Rebase onto branch
git rebase -i HEAD~3                # Interactive rebase
git cherry-pick <commit>            # Apply specific commit
```

## Remote Operations

```bash
git remote -v                       # List remotes
git remote add <name> <url>         # Add remote
git fetch                           # Download changes
git pull                            # Fetch + merge
git pull --rebase                   # Fetch + rebase
git push                            # Upload changes
git push -u origin <branch>         # Push and track
git push --force-with-lease         # Force push (safer)
```

## Undoing Changes

```bash
git restore <file>                  # Discard changes (Git 2.23+)
git restore --staged <file>         # Unstage file
git commit --amend                  # Fix last commit
git reset HEAD~1                    # Undo last commit (keep changes)
git reset --hard HEAD~1             # Undo last commit (discard)
git revert <commit>                 # Create undo commit
git reflog                          # View HEAD history
```

## Stashing

```bash
git stash                           # Save changes
git stash push -m "description"     # Save with message
git stash list                      # List stashes
git stash pop                       # Apply and remove
git stash apply                     # Apply and keep
git stash drop                      # Remove stash
```

## Tagging

```bash
git tag                             # List tags
git tag v1.0.0                      # Lightweight tag
git tag -a v1.0.0 -m "message"      # Annotated tag
git push --tags                     # Push all tags
git tag -d v1.0.0                   # Delete local tag
git push origin --delete v1.0.0     # Delete remote tag
```

## Inspection

```bash
git log -S "string"                 # Find commits adding/removing string
git log --grep="pattern"            # Search commit messages
git bisect start                    # Start binary search
git bisect good/bad                 # Mark commits
git bisect reset                    # End bisect
```

## Cleanup

```bash
git clean -df                       # Remove untracked files/dirs
git gc                              # Garbage collection
git remote prune origin             # Remove stale remote refs
git branch --merged | xargs git branch -d  # Delete merged branches
```

## Common Patterns

### Start a Feature

```bash
git checkout main && git pull
git switch -c feature/my-feature
```

### Update Feature Branch

```bash
git fetch origin
git rebase origin/main
```

### Squash Before Merge

```bash
git rebase -i HEAD~n                # Pick first, squash rest
```

### Sync Fork with Upstream

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
```

## Useful Aliases

Add to `~/.gitconfig`:

```ini
[alias]
    s = status -s
    co = checkout
    br = branch
    ci = commit
    lg = log --oneline --graph --all --decorate
    undo = reset HEAD~1 --mixed
    amend = commit --amend --no-edit
    last = log -1 HEAD
    unstage = restore --staged
```

## Symbols Reference

| Symbol      | Meaning                               |
| ----------- | ------------------------------------- |
| `HEAD`      | Current commit                        |
| `HEAD~1`    | Parent of HEAD                        |
| `HEAD~n`    | n commits before HEAD                 |
| `HEAD^`     | First parent (same as `~1`)           |
| `HEAD^2`    | Second parent (for merges)            |
| `@`         | Shorthand for HEAD                    |
| `@{u}`      | Upstream branch                       |
| `<ref>@{n}` | Reflog entry n positions ago          |
| `..`        | Range (commits in B not in A)         |
| `...`       | Symmetric difference (unique to each) |
