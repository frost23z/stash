---
sidebar_position: 11
sidebar_label: Emergency Recovery
description: Quick solutions for common Git disasters—recover commits, undo mistakes, and escape bad situations.
---

# Emergency Recovery

Quick fixes for common Git disasters. When things go wrong, don't panic!

:::tip This is a Reference
For conceptual understanding of undo operations, see [Undoing Changes](./undoing.md). This page is for quick copy-paste solutions when you're in trouble.
:::

## The Magic Time Machine

**Reflog remembers everything.** Even things you think you deleted.

```bash
git reflog
# Shows history of where HEAD has been
# Each entry has index: HEAD@{0}, HEAD@{1}, etc.

# Go back to before you broke everything
git reset HEAD@{index}
```

## I Need to Change My Last Commit

### Just the Message

```bash
git commit --amend
# Opens editor to change message
```

### Forgot to Add a File

```bash
git add forgotten_file
git commit --amend --no-edit
```

## I Committed to the Wrong Branch

### Method 1: Reset + Stash

```bash
# Undo commit but keep changes
git reset HEAD~ --soft
git stash

# Switch to correct branch
git checkout correct-branch
git stash pop
git add .
git commit -m "message"
```

### Method 2: Cherry-pick

```bash
# From correct branch, grab the commit
git checkout correct-branch
git cherry-pick wrong-branch

# Remove from wrong branch
git checkout wrong-branch
git reset HEAD~ --hard
```

## I Committed to Main Instead of a New Branch

```bash
# Create new branch with the commit
git branch new-branch

# Remove commit from main
git reset HEAD~ --hard

# Your commit now lives in new-branch
git checkout new-branch
```

## I Need to Undo a Commit from Way Back

```bash
# Find the commit
git log --oneline

# Create a new commit that undoes it
git revert <commit-hash>
```

:::info
`revert` creates a NEW commit that undoes the old one. History is preserved.
:::

## I Need to Undo Changes to a File

```bash
# Find commit before the changes
git log --oneline -- path/to/file

# Restore file from that commit
git checkout <commit-hash> -- path/to/file
git commit -m "Revert file to previous version"
```

## My Diff is Empty But I Made Changes

You probably staged the changes already:

```bash
git diff --staged
```

## I Need to Remove a File from Git But Keep It Locally

```bash
git rm --cached <file>
# Add to .gitignore if needed
echo "<file>" >> .gitignore
git commit -m "Remove file from tracking"
```

## I Accidentally Added a File to the Last Commit

```bash
# Undo last commit, keep changes staged
git reset --soft HEAD~

# Unstage the file
git reset HEAD <file-to-remove>

# Re-commit without it
git commit -c ORIG_HEAD
```

## I Need to Undo a Merge

### Not Yet Pushed

```bash
git reset --hard HEAD~1
```

### Already Pushed

```bash
git revert -m 1 <merge-commit>
```

## I Need to Delete a Branch

```bash
# Local branch
git branch -d branch-name       # Safe (must be merged)
git branch -D branch-name       # Force delete

# Remote branch
git push origin --delete branch-name
```

## I Pushed Sensitive Data

```bash
# Remove from history (install git-filter-repo first)
git filter-repo --path <file> --invert-paths

# Force push (coordinate with team!)
git push --force-with-lease
```

:::danger
After removing sensitive data:

1. Rotate any exposed credentials immediately
2. Force push to all remotes
3. Have all collaborators re-clone
   :::

## I Want to Start Over Completely

### Keep History, Match Remote

```bash
git fetch origin
git reset --hard origin/main
git clean -df                   # Remove untracked files
```

### Nuclear Option

```bash
cd ..
rm -rf repo-directory
git clone <url>
```

## Quick Reference Table

| Situation               | Command                        |
| ----------------------- | ------------------------------ |
| Undo last commit        | `git reset HEAD~`              |
| Undo last commit (hard) | `git reset --hard HEAD~`       |
| Amend last commit       | `git commit --amend`           |
| Unstage file            | `git restore --staged <file>`  |
| Discard file changes    | `git restore <file>`           |
| Undo public commit      | `git revert <commit>`          |
| Find lost commits       | `git reflog`                   |
| Recover from reflog     | `git reset HEAD@{n}`           |
| Save work temporarily   | `git stash`                    |
| Get stashed work back   | `git stash pop`                |
| Match remote exactly    | `git reset --hard origin/main` |
| Remove untracked files  | `git clean -df`                |

## Golden Rules

1. **Don't panic** - Git rarely loses data permanently
2. **Check reflog first** - Your commits are probably still there
3. **Don't force push to shared branches** - Coordinate with team
4. **When in doubt, make a backup branch** - `git branch backup` before risky operations
5. **Never rewrite public history** - Use `revert` instead of `reset`
