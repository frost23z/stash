---
sidebar_position: 6
sidebar_label: Branching & Merging
description: Creating branches, merging changes, rebasing commits, and managing parallel development.
---

# Branching & Merging

Nearly every VCS has some form of branching support, but Git's branching model is its **killer feature**—what truly sets it apart.

A branch in Git is simply a lightweight movable pointer to a commit. The default branch is called `main` (or `master`). Every time you commit, the branch pointer moves forward automatically.

:::tip Why Git Branches Are Different
In many older VCS tools, branching involves copying all project files into a second directory—this can take seconds or even minutes for large projects.

In Git, branches are incredibly lightweight—just a 41-byte file containing a commit hash. Creating a branch is instantaneous. This encourages workflows that branch and merge often, even multiple times in a day.
:::

## Branch Basics

```bash
# List branches
git branch                          # Local branches
git branch -r                       # Remote branches
git branch -a                       # All branches
git branch -v                       # With last commit info
git branch -vv                      # With tracking info

# Create branch
git branch <name>
git branch <name> <commit>          # From specific commit

# Switch branch
git checkout <name>
git switch <name>                   # Git 2.23+ (preferred)

# Create and switch
git checkout -b <name>
git switch -c <name>                # Git 2.23+ (preferred)

# Delete branch
git branch -d <name>                # Safe delete (must be merged)
git branch -D <name>                # Force delete

# Rename branch
git branch -m <old> <new>
git branch -m <new>                 # Rename current branch
```

:::tip git switch vs git checkout
`git switch` (introduced in Git 2.23) is designed specifically for switching branches, while `git checkout` is a multipurpose command. Using `switch` makes your intent clearer:

```bash
# New way (clearer intent)
git switch main                     # Switch branches
git restore <file>                  # Restore file

# Old way (overloaded command)
git checkout main                   # Switch branches
git checkout -- <file>              # Restore file
```

:::

## Understanding HEAD

HEAD points to your current position:

```text
# Normal state: HEAD → branch → commit
HEAD → main → abc123

# Detached HEAD: HEAD → commit directly
HEAD → abc123
```

```bash
# See where HEAD points
cat .git/HEAD

# Detach HEAD (checkout specific commit)
git checkout <commit>

# Get back to branch
git checkout <branch>
```

## Merging

Merge brings changes from one branch into another. Git uses the branch tips and their common ancestor to determine how to merge.

```bash
# Merge branch into current branch
git checkout main
git merge feature

# Merge with commit message
git merge feature -m "Merge feature into main"

# Abort merge (if conflicts)
git merge --abort
```

### Merge Strategies

Git selects a merge strategy automatically, but you can specify one with `-s`:

| Strategy    | Use Case                                                                  |
| ----------- | ------------------------------------------------------------------------- |
| `ort`       | Default for two branches since Git 2.33 (faster, better rename detection) |
| `recursive` | Legacy default, now redirects to `ort`                                    |
| `resolve`   | Simple 3-way merge, doesn't handle renames                                |
| `octopus`   | Merging more than two branches (no conflicts allowed)                     |
| `ours`      | Keep only our changes, ignore theirs entirely                             |
| `subtree`   | Merge a project into a subdirectory                                       |

**Strategy options** (with `-X`):

```bash
# When conflicts occur, favor our changes
git merge -X ours feature

# Favor their changes
git merge -X theirs feature

# Ignore whitespace changes
git merge -X ignore-space-change feature
```

:::info ours Strategy vs -X ours Option

- `git merge -s ours feature` - Completely ignores the other branch (no changes merged)
- `git merge -X ours feature` - Merges normally but auto-resolves conflicts by preferring our side
  :::

### Merge Types

**Fast-forward merge**: When the target branch has no new commits since the branches diverged, Git can simply move the pointer forward.

```text
Before:                      After:
main                         main, feature
  ↓                            ↓
  o ← o ← o ← o               o ← o ← o ← o
              ↑
           feature
```

Git says "Fast-forward" because it can just move the pointer—there's no divergent work to reconcile.

```bash
# Force a merge commit even if fast-forward is possible
git merge --no-ff feature   # Creates explicit merge point in history
```

:::tip When to Use --no-ff
Forcing a merge commit (`--no-ff`) preserves the fact that a feature existed as a separate branch. This is useful for:

- Keeping a clear record of feature development
- Making it easy to revert an entire feature
- Following GitFlow or similar branching models
  :::

**Three-way merge**: When both branches have new commits, Git performs a three-way merge using:

1. The two branch tips (what you're merging)
2. Their common ancestor (where they diverged)

```text
Before:                        After:
        main                         main
          ↓                            ↓
o ← o ← o ← o              o ← o ← o ← o ← M  (merge commit)
        ↖                          ↖     ↗
         o ← o                      o ← o
             ↑                          ↑
          feature                   feature
```

The merge commit `M` has **two parents**—it knows about both lines of development.

### Resolving Conflicts

When Git can't automatically merge (same lines changed in both branches), you get a merge conflict:

```bash
$ git merge feature
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

**Step 1: See what's conflicted**

```bash
git status                          # Lists all conflicted files
```

**Step 2: Open the file and find conflict markers**

```text
<<<<<<< HEAD
Your changes (current branch)
=======
Their changes (branch being merged)
>>>>>>> feature
```

**Step 3: Resolve by choosing one side, combining, or rewriting**

Remove the markers (`<<<<<<<`, `=======`, `>>>>>>>`) and keep the code you want. You have three options:

- Keep your version (delete theirs)
- Keep their version (delete yours)
- Combine both changes manually

**Step 4: Mark as resolved and complete the merge**

```bash
git add <resolved-file>             # Staging marks it resolved
git commit                          # Complete the merge
```

:::tip Merge Tools
Use `git mergetool` to open a visual merge tool:

```bash
git config --global merge.tool vimdiff   # or meld, kdiff3, vscode
git mergetool                            # Opens configured tool
```

Popular merge tools: VS Code, meld, kdiff3, Beyond Compare, P4Merge
:::

:::info Aborting a Merge
If things go wrong and you want to start over:

```bash
git merge --abort                   # Returns to pre-merge state
```

:::

## Rebasing

Rebase replays commits onto a new base - creates linear history.

```bash
# Rebase current branch onto main
git checkout feature
git rebase main
```

```text
Before:                    After:
        main                     main
          ↓                        ↓
o ← o ← o ← o              o ← o ← o ← o ← o' ← o'
        ↖                                      ↑
         o ← o                              feature
             ↑
          feature
```

**What happens during rebase:**

1. Git finds the common ancestor of the two branches
2. Gets the diff introduced by each commit on your branch
3. Saves those diffs to temporary files
4. Resets your branch to the target branch
5. Applies each change in turn, creating new commits

The result is identical content to a merge, but with a linear history.

:::danger Golden Rule of Rebasing
**Do not rebase commits that exist outside your repository and that people may have based work on.**

When you rebase, you're abandoning existing commits and creating new ones that are similar but different. If you push commits, others pull them, and then you rewrite those commits with `git rebase` and push again, your collaborators will have to re-merge their work. Things get messy.

**Safe to rebase:** Commits that have never left your machine, or commits on your own feature branch that no one else has based work on.

**Never rebase:** Commits on shared branches like `main`, or any branch others have pulled.
:::

### Interactive Rebase

Edit, squash, reorder, or drop commits:

```bash
git rebase -i HEAD~3                # Last 3 commits
git rebase -i <commit>              # From specific commit
```

Commands in interactive rebase:

```text
pick   - use commit as-is
reword - edit commit message
edit   - stop to amend commit
squash - meld into previous commit (keep message)
fixup  - meld into previous commit (discard message)
drop   - remove commit
```

### Squashing Commits

Squashing combines multiple commits into one. This is useful for cleaning up messy history before merging a feature branch:

```bash
# Squash last 4 commits
git rebase -i HEAD~4
```

In the editor, keep `pick` for the first commit and change the rest to `squash` (or `s`):

```text
pick   abc1234 Add user authentication
squash def5678 Fix typo in auth module
squash 789abc0 Add password validation
squash 0123def Update tests
```

Save and close. Git opens another editor where you can write a new combined commit message.

**Alternative: Squash during merge**

```bash
git checkout main
git merge --squash feature
git commit -m "Add complete user authentication feature"
```

This stages all changes from `feature` but doesn't commit—you create one clean commit manually.

### Advanced Rebase: --onto

The `--onto` option lets you transplant a range of commits onto a new base:

```bash
# Transplant feature onto main, excluding the server branch
git rebase --onto main server feature
```

Use case: You branched `feature` from `server`, but now want `feature` based on `main` instead, without the `server` commits.

### Rebase vs Merge

| Aspect       | Merge                  | Rebase                 |
| ------------ | ---------------------- | ---------------------- |
| History      | Preserves true history | Creates linear history |
| Commits      | Creates merge commit   | Rewrites commits       |
| Conflicts    | Resolve once           | May resolve multiple   |
| Public use   | Safe                   | Dangerous if pushed    |
| Traceability | Shows when merged      | Looks like linear work |

:::tip Philosophy: History as Record vs Story

- **Merge preserves history as a record**: The repository's commit history is a record of _what actually happened_. Merge commits show when work came together.
- **Rebase creates history as a story**: The commit history tells the story of _how your project was made_. You wouldn't publish a first draft of a book—why show messy work?

**Practical approach:** Rebase local changes before pushing to clean up your work, but never rebase anything that you've pushed to a shared branch.
:::

## Cherry-Pick

Apply specific commits from one branch to another without merging the entire branch:

```bash
# Cherry-pick a single commit
git cherry-pick <commit>

# Cherry-pick multiple commits
git cherry-pick <commit1> <commit2> <commit3>

# Cherry-pick a range of commits (exclusive of first commit)
git cherry-pick <start-commit>..<end-commit>

# Cherry-pick a range (inclusive)
git cherry-pick <start-commit>^..<end-commit>
```

### Cherry-Pick Options

```bash
# Add "(cherry picked from commit ...)" to the message
git cherry-pick -x <commit>

# Don't commit automatically (stage changes only)
git cherry-pick -n <commit>
git cherry-pick --no-commit <commit>

# Edit the commit message
git cherry-pick -e <commit>
```

:::tip When to Use Cherry-Pick

- **Backporting bug fixes**: Apply a fix from `main` to a release branch
- **Selective feature adoption**: Pull specific features without merging everything
- **Recovering commits**: Grab commits from a branch you're about to delete
- **Applying patches**: When someone shares a specific commit hash

**Note:** Cherry-picking creates _new_ commits with different hashes. The original commits remain on their branch.
:::

### Handling Cherry-Pick Conflicts

When a cherry-pick has conflicts:

```bash
# See what's conflicted
git status

# After resolving conflicts, continue
git cherry-pick --continue

# Or abort and return to previous state
git cherry-pick --abort

# Skip this commit and continue with the rest
git cherry-pick --skip
```

### Cherry-Pick vs Merge vs Rebase

| Scenario                                       | Best Approach         |
| ---------------------------------------------- | --------------------- |
| Bring all changes from feature to main         | Merge                 |
| Apply commits to main, maintain linear history | Rebase (if local)     |
| Apply 1-2 specific commits between branches    | Cherry-pick           |
| Backport a fix to release branch               | Cherry-pick with `-x` |

## Tagging

Tags mark specific points in history (usually releases):

```bash
# List tags
git tag

# Lightweight tag (just a pointer)
git tag v1.0.0

# Annotated tag (recommended - includes metadata)
git tag -a v1.0.0 -m "Version 1.0.0"

# Tag specific commit
git tag -a v1.0.0 <commit>

# Push tags
git push origin v1.0.0
git push origin --tags              # All tags

# Delete tag
git tag -d v1.0.0                   # Local
git push origin --delete v1.0.0    # Remote
```
