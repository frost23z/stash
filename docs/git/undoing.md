---
sidebar_position: 8
sidebar_label: Undoing Changes
description: How to undo mistakes—restoring files, resetting commits, reverting changes, and using the reflog.
---

# Undoing Changes

Git provides multiple ways to undo changes. The right tool depends on what you want to undo and whether changes are public.

:::tip Remember the Data Model
Every "undo" operation is really just manipulating objects and moving references. Understanding this makes recovery predictable.
:::

## Undoing Working Directory Changes

Discard uncommitted changes to files:

```bash
# Discard changes in specific file
git checkout -- <file>              # Old way
git restore <file>                  # Git 2.23+

# Discard all uncommitted changes
git checkout -- .
git restore .

# Discard changes but keep backup
git stash
```

## Unstaging Files

Remove from staging area (keep changes in working directory):

```bash
# Unstage specific file
git reset HEAD <file>               # Old way
git restore --staged <file>         # Git 2.23+

# Unstage all
git reset HEAD
git restore --staged .
```

## Amending Last Commit

Fix the most recent commit:

```bash
# Change commit message
git commit --amend

# Add forgotten files (keep message)
git add <forgotten-file>
git commit --amend --no-edit

# Change message without editor
git commit --amend -m "new message"
```

:::warning
Only amend commits that haven't been pushed!
:::

## Reverting Commits

Create new commit that undoes a previous commit (safe for public branches):

```bash
# Revert specific commit
git revert <commit>

# Revert without auto-commit
git revert -n <commit>

# Revert merge commit (specify which parent to keep)
git revert -m 1 <merge-commit>
```

**Key insight**: `git revert` doesn't erase history—it **adds** a new commit that applies the inverse of the specified commit. The original commit remains visible in history.

This makes revert safe for shared branches because you're not rewriting history.

## Resetting

Move branch pointer backwards. Three modes:

| Mode      | HEAD | Index | Working Dir |
| --------- | ---- | ----- | ----------- |
| `--soft`  | Yes  | No    | No          |
| `--mixed` | Yes  | Yes   | No          |
| `--hard`  | Yes  | Yes   | Yes         |

```bash
# Soft: uncommit, keep staged
git reset --soft HEAD~1

# Mixed (default): uncommit, unstage, keep changes
git reset HEAD~1
git reset --mixed HEAD~1

# Hard: uncommit, unstage, delete changes (DANGEROUS)
git reset --hard HEAD~1

# Reset to specific commit
git reset --hard <commit>

# Reset to remote state
git reset --hard origin/main
```

### Reset vs Revert

| Aspect       | Reset          | Revert         |
| ------------ | -------------- | -------------- |
| Modifies     | Branch pointer | Creates commit |
| History      | Rewrites       | Preserves      |
| Public safe? | No             | Yes            |
| Use when     | Local undo     | Public undo    |

## The Reflog (Time Machine)

Git keeps log of where HEAD has been. Your safety net!

```bash
# View reflog
git reflog

# Output example:
# abc1234 HEAD@{0}: commit: Fix bug
# def5678 HEAD@{1}: checkout: moving from feature to main
# ghi9012 HEAD@{2}: commit: Add feature

# Recover using reflog
git reset --hard HEAD@{2}
git checkout HEAD@{5}
```

:::tip Reflog Retention
By default, reflog entries expire after 90 days (or 30 days for unreachable commits). This is configurable via `gc.reflogExpire` and `gc.reflogExpireUnreachable`. The reflog is local only—it's never shared with remotes.
:::

## Common Recovery Scenarios

### Accidentally Committed to Wrong Branch

```bash
# Move commit to new branch
git branch new-branch              # Create branch at current commit
git reset --hard HEAD~1            # Remove from current branch
git checkout new-branch            # Switch to new branch
```

Or with cherry-pick:

```bash
git checkout correct-branch
git cherry-pick <commit>
git checkout wrong-branch
git reset --hard HEAD~1
```

### Recover Deleted Branch

```bash
# Find the commit
git reflog

# Recreate branch
git branch recovered-branch <commit-hash>
```

### Undo a Merge

```bash
# If not pushed - reset
git reset --hard HEAD~1

# If pushed - revert
git revert -m 1 HEAD
```

### Recover Deleted File

```bash
# Find when file was deleted
git log --all --full-history -- <file-path>

# Restore from commit before deletion
git checkout <commit>^ -- <file-path>
```

### Completely Reset to Remote

```bash
git fetch origin
git reset --hard origin/main
git clean -df                       # Remove untracked files/dirs
```

## Stashing

Temporarily save changes without committing. Useful when you need to switch branches but aren't ready to commit.

**Scenario**: You are working on a branch and have uncommitted changes. Switching to another branch may fail due to conflicts. **Solution**: temporarily save your changes using `git stash`.

```bash
# Stash changes
git stash
git stash push -m "description"

# Stash including untracked files
git stash -u
git stash --include-untracked

# List stashes
git stash list

# Apply and keep stash
git stash apply
git stash apply stash@{2}

# Apply and remove stash
git stash pop

# View stash contents
git stash show
git stash show -p                   # With diff

# Drop stash
git stash drop
git stash drop stash@{2}

# Clear all stashes
git stash clear

# Create a branch from a stash
git stash branch <branch-name>
```

:::info How the Stash Works
Stashes are stored in a **stack** (`stash@{0}` is the most recent). Under the hood, stashes are actually commits—Git creates special commits that store your working directory and index state. This is why you can even create branches from stashes.

```bash
# See stash as commits
git log --oneline stash@{0}
```

:::

### Stash Use Cases

```bash
# Switch branches with uncommitted changes
git stash
git checkout other-branch
# work...
git checkout original-branch
git stash pop

# Pull with local changes
git stash
git pull
git stash pop
```
