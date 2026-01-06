---
sidebar_position: 10
sidebar_label: Advanced Topics
description: Power features—interactive staging, rewriting history, worktrees, submodules, hooks, and optimization.
---

# Advanced Git

These topics build on your foundational knowledge. Use them to increase efficiency, customize workflows, and handle complex scenarios.

## Interactive Staging

Stage specific parts of files:

```bash
git add -p <file>
git add --patch
```

Options in patch mode:

```shell
y - stage this hunk
n - don't stage this hunk
s - split into smaller hunks
e - manually edit hunk
q - quit
? - help
```

## Rewriting History

### Interactive Rebase

Edit, squash, reorder commits:

```bash
git rebase -i HEAD~5               # Last 5 commits
git rebase -i <base-commit>
```

Common operations:

```shell
# Squash multiple commits into one
pick abc1234 First commit
squash def5678 Second commit
squash ghi9012 Third commit

# Reorder commits (just move lines)
pick def5678 Second commit
pick abc1234 First commit

# Edit a commit
edit abc1234 Commit to modify
# Git stops, you make changes
git commit --amend
git rebase --continue

# Drop a commit
drop abc1234 Commit to remove
```

### Filter-Branch / Filter-Repo

For large-scale history rewrites (use `git-filter-repo` instead of deprecated `filter-branch`):

```bash
# Install
pip install git-filter-repo

# Remove file from entire history
git filter-repo --path <file> --invert-paths

# Change author email
git filter-repo --email-callback '
    return email.replace(b"old@email.com", b"new@email.com")
'
```

## Worktrees

Work on multiple branches simultaneously without stashing or committing:

```bash
# Create worktree for a branch
git worktree add ../feature-branch feature
git worktree add -b new-branch ../new-branch    # Create new branch

# List worktrees
git worktree list

# Remove worktree
git worktree remove ../feature-branch

# Prune stale worktree info
git worktree prune
```

:::tip When to Use Worktrees

- Reviewing a PR while keeping your current work untouched
- Running tests on one branch while developing on another
- Comparing behavior between branches side-by-side
  :::

## Submodules

Include other repositories within yours. Submodules pin to a specific commit of the external repo.

```bash
# Add submodule
git submodule add <url> <path>

# Clone repo with submodules
git clone --recurse-submodules <url>

# Initialize submodules after clone
git submodule init
git submodule update

# Update all submodules to latest remote commits
git submodule update --remote

# Remove submodule
git submodule deinit <path>
git rm <path>
rm -rf .git/modules/<path>          # Clean up .git directory
```

:::warning Submodule Gotchas

- Submodules point to specific commits, not branches. You must explicitly update them.
- After `git pull`, run `git submodule update` to sync submodules.
- Collaborators need `--recurse-submodules` or must run `submodule init` and `update`.
- Consider alternatives like Git subtree or package managers for simpler workflows.
  :::

## Hooks

Scripts that run on Git events. Located in `.git/hooks/`:

```bash
# Common hooks
pre-commit      # Before commit - lint, test
commit-msg      # Validate commit message
pre-push        # Before push
post-merge      # After merge
post-checkout   # After checkout
```

Example pre-commit hook:

```bash
#!/bin/sh
# .git/hooks/pre-commit

# Run tests
npm test
if [ $? -ne 0 ]; then
    echo "Tests failed. Commit aborted."
    exit 1
fi

# Run linter
npm run lint
```

:::tip Sharing Hooks
Hooks in `.git/hooks/` are not version-controlled. Use [Husky](https://typicode.github.io/husky/) (Node.js) or [Lefthook](https://github.com/evilmartians/lefthook) (any language) to share hooks with your team via the repository.

```bash
# With Lefthook (example lefthook.yml)
pre-commit:
  commands:
    lint:
      run: npm run lint
    test:
      run: npm test
```

:::

## Searching

### Search File Contents

```bash
# Search working directory
git grep "pattern"
git grep -n "pattern"              # With line numbers
git grep -c "pattern"              # Count matches

# Search specific commit
git grep "pattern" <commit>

# Search with context
git grep -C 3 "pattern"            # 3 lines context
```

### Search Commits

```bash
# Search commit messages
git log --grep="bug fix"

# Search code changes (pickaxe)
git log -S "function_name"         # Commits adding/removing string
git log -G "regex"                 # Commits matching regex
```

## Bisect

Binary search for bug-introducing commit. This is invaluable when you know something broke but don't know which commit caused it.

```bash
# Start bisect
git bisect start

# Mark current as bad
git bisect bad

# Mark known good commit
git bisect good <commit>

# Git checks out middle commit
# Test, then mark:
git bisect good                    # or
git bisect bad

# Repeat until found
# Git will tell you: "<hash> is the first bad commit"

# End bisect (return to original HEAD)
git bisect reset
```

:::tip Bisect in Practice
Before starting bisect, have a reliable way to test for the bug. This could be:

- Running a specific test: `npm test -- --grep "auth"`
- Checking if a file contains certain code
- Running your app and checking behavior manually
  :::

### Automated Bisect

```bash
git bisect start HEAD <good-commit>
git bisect run npm test            # Or any command
```

## Partial Clone

For large repositories, you can reduce initial clone time and disk usage:

```bash
# Blobless clone (download blobs on demand)
git clone --filter=blob:none <url>

# Treeless clone (even sparser)
git clone --filter=tree:0 <url>

# Shallow clone (limited history)
git clone --depth 1 <url>
git fetch --unshallow              # Get full history later
```

:::info Sparse Checkout
For monorepos where you only need certain directories:

```bash
git clone --filter=blob:none --sparse <url>
cd repo
git sparse-checkout set path/to/needed/dir
```

This downloads only the files you need, significantly reducing disk usage.
:::

## Maintenance Commands

```bash
# Garbage collection
git gc
git gc --aggressive

# Verify repository integrity
git fsck

# Prune unreachable objects
git prune

# Optimize repository
git repack -a -d
```

## Useful Aliases

Add to `~/.gitconfig`:

```ini
[alias]
    # Short status
    s = status -s

    # Pretty log
    lg = log --oneline --graph --all --decorate
    hist = log --pretty=format:'%C(yellow)%h%Creset %ad | %s%d [%an]' --graph --date=short

    # Undo last commit
    undo = reset HEAD~1 --mixed

    # Amend without edit
    amend = commit --amend --no-edit

    # Show branches with last commit
    branches = branch -v

    # Prune and fetch
    pf = fetch --prune --all

    # Interactive rebase
    ri = rebase -i

    # Show what would be pushed
    outgoing = log @{u}..

    # Show what would be pulled
    incoming = log ..@{u}
```

## Useful Config

```bash
# Rebase on pull
git config --global pull.rebase true

# Auto-setup remote tracking
git config --global push.autoSetupRemote true

# Better diff algorithm
git config --global diff.algorithm histogram

# Auto-correct typos
git config --global help.autocorrect 10

# Default branch name
git config --global init.defaultBranch main

# Sign commits with GPG
git config --global commit.gpgsign true
```
