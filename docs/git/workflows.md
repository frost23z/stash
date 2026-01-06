---
sidebar_position: 9
sidebar_label: Workflows
description: Team collaboration patterns—feature branches, Gitflow, trunk-based development, and commit conventions.
---

# Git Workflows

Different teams use different workflows. Choose based on team size, release cycle, and project needs.

Now that you understand Git's mechanics, this section covers how teams organize their work.

## Feature Branch Workflow

**Best for**: Most teams

Every feature gets its own branch off `main`:

```text
main:     o───o───────o───o───o
               \     /
feature:        o───o
```

```bash
# Start feature
git checkout main
git pull
git checkout -b feature/login-page

# Work on feature
git add .
git commit -m "Add login form"
git push -u origin feature/login-page

# Keep updated with main
git fetch origin
git rebase origin/main

# Merge via Pull Request (web UI)
# Then cleanup
git checkout main
git pull
git branch -d feature/login-page
```

## Gitflow Workflow

**Best for**: Scheduled releases, versioned software

Uses multiple long-lived branches:

```text
main:     o─────────────────o────────────o (releases)
           \               /              \
release:    \         o───o                \
             \       /                      \
develop:      o───o─o───o───o───o───o───o───o
                   \       /
feature:            o───o
```

| Branch    | Purpose                    |
| --------- | -------------------------- |
| `main`    | Production releases only   |
| `develop` | Integration branch         |
| `feature` | New features               |
| `release` | Release preparation        |
| `hotfix`  | Emergency production fixes |

```bash
# Feature
git checkout -b feature/x develop
# ... work ...
git checkout develop
git merge --no-ff feature/x

# Release
git checkout -b release/1.0 develop
# ... testing, version bump ...
git checkout main
git merge --no-ff release/1.0
git tag v1.0
git checkout develop
git merge --no-ff release/1.0

# Hotfix
git checkout -b hotfix/1.0.1 main
# ... fix ...
git checkout main
git merge --no-ff hotfix/1.0.1
git tag v1.0.1
git checkout develop
git merge --no-ff hotfix/1.0.1
```

## Trunk-Based Development

**Best for**: CI/CD, experienced teams

Everyone commits to `main` (trunk) frequently. Short-lived feature branches if any:

```text
main:     o───o───o───o───o───o───o───o
                   \   /
feature:            o
```

Key practices:

- Commits to main daily (or more)
- Feature flags for incomplete work
- Strong automated testing
- Small, incremental changes

```bash
# Short feature branch (optional)
git checkout -b feature/small-change
# Work for hours, not days
git push -u origin feature/small-change
# PR, review, merge same day
```

## Forking Workflow

**Best for**: Open source

Contributors don't push to main repo. They fork, work in their fork, and submit PRs:

```bash
# 1. Fork on GitHub

# 2. Clone your fork
git clone https://github.com/YOU/repo.git
cd repo

# 3. Add upstream
git remote add upstream https://github.com/ORIGINAL/repo.git

# 4. Create feature branch
git checkout -b my-feature

# 5. Work and push to YOUR fork
git push origin my-feature

# 6. Create PR from your fork to original

# 7. Keep fork updated
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
```

## Commit Message Conventions

### Conventional Commits

[Conventional Commits](https://www.conventionalcommits.org/) is a specification for adding human and machine-readable meaning to commit messages. Many tools can parse these messages to automatically generate changelogs, determine semantic version bumps, and trigger CI/CD pipelines.

```text
<type>(<scope>): <description>

[optional body]

[optional footer]
```

Types:

| Type       | Use For                      |
| ---------- | ---------------------------- |
| `feat`     | New feature                  |
| `fix`      | Bug fix                      |
| `docs`     | Documentation only           |
| `style`    | Formatting, no code change   |
| `refactor` | Code change, no feature/fix  |
| `test`     | Adding tests                 |
| `chore`    | Build, tooling, dependencies |
| `perf`     | Performance improvement      |
| `ci`       | CI configuration             |
| `revert`   | Reverting a previous commit  |

:::tip Breaking Changes
Append `!` after the type/scope to indicate a breaking change: `feat(api)!: remove deprecated endpoints`. You can also add `BREAKING CHANGE:` in the footer.
:::

Examples:

```text
feat(auth): add OAuth login support

fix(api): handle null response from server

docs: update installation instructions

refactor(parser): simplify regex logic

chore(deps): bump lodash to 4.17.21
```

### Seven Rules of Great Commits

1. Separate subject from body with blank line
2. Limit subject to 50 characters
3. Capitalize the subject line
4. Don't end subject with period
5. Use imperative mood ("Add" not "Added")
6. Wrap body at 72 characters
7. Explain what and why, not how

Good:

```text
Add user authentication with JWT

- Implement login/logout endpoints
- Add JWT token generation
- Store refresh tokens in Redis
- Add authentication middleware

Closes #123
```

## Pull Request Best Practices

### Creating PRs

- **Small and focused**: One feature/fix per PR
- **Descriptive title**: What does this change?
- **Good description**: Why, what, how, testing
- **Link issues**: "Fixes #123" or "Relates to #456"
- **Self-review first**: Check your own diff

### Reviewing PRs

```bash
# Fetch and checkout PR locally
git fetch origin pull/123/head:pr-123
git checkout pr-123

# Or with GitHub CLI
gh pr checkout 123
```

Review checklist:

- Does the code work?
- Is it readable and maintainable?
- Are edge cases handled?
- Are there tests?
- Does it follow project conventions?

## Branch Naming

```text
feature/    - New features
bugfix/     - Bug fixes
hotfix/     - Urgent production fixes
release/    - Release branches
docs/       - Documentation
refactor/   - Code refactoring
test/       - Test additions
```

Examples:

```text
feature/user-authentication
bugfix/login-redirect-loop
hotfix/security-patch-v2.1.1
release/v3.0.0
docs/api-endpoints
```
