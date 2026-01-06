---
sidebar_position: 5
sidebar_label: Basic Commands
description: Essential Git commands for daily development—setup, staging, committing, and inspecting history.
---

# Basic Commands

With the data model understood, Git commands become intuitive. Each command manipulates objects, references, or the three trees.

## Setup

Git configuration happens at three levels, with each level overriding the previous:

| Level  | Flag       | Location         | Scope                      |
| ------ | ---------- | ---------------- | -------------------------- |
| System | `--system` | `/etc/gitconfig` | All users on the system    |
| Global | `--global` | `~/.gitconfig`   | All repos for current user |
| Local  | `--local`  | `.git/config`    | Current repository only    |

```bash
# Configure identity (required for commits)
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

# Set default branch name
git config --global init.defaultBranch main

# Set default editor
git config --global core.editor "code --wait"

# View all config
git config --list
git config --list --show-origin      # Show which file each setting comes from
```

### Useful Configuration Options

```bash
# Enable auto-correct for mistyped commands (wait 1.5 seconds before running)
git config --global help.autocorrect 15

# Set default pager (or disable paging)
git config --global core.pager "less"
git config --global core.pager ''      # Disable paging

# Configure line endings (important for cross-platform teams)
git config --global core.autocrlf input  # On Linux/Mac
git config --global core.autocrlf true   # On Windows

# Enable colored output
git config --global color.ui auto

# Set up commit message template
git config --global commit.template ~/.gitmessage.txt

# Configure pull to rebase by default
git config --global pull.rebase true
```

## Creating Repositories

### Initializing a New Repository

```bash
# Initialize new repository
git init
```

**What `git init` does:**

- Creates the hidden `.git` folder
- This folder stores the complete history of the project
- Tracks changes to all files and subfolders
- Contains Git configuration and metadata

**Run `git init` only once per project.** After initialization, you have a working Git repository.

### Cloning an Existing Repository

```bash
# Clone existing repository
git clone <url>
git clone <url> <directory>          # Clone to specific folder
git clone --depth=1 <url>            # Shallow clone (latest only)
```

Cloning downloads the entire repository, including full history, and automatically sets up `origin` as the remote.

## The Three States

Files exist in three states:

```mermaid
graph LR
    A[Working Directory] --> B[Staging Area (Index)]
    B --> C[Repository]
    subgraph States
    A -->|modified| A
    B -->|staged| B
    C -->|committed| C
    end
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#ff9,stroke:#333,stroke-width:2px
    style C fill:#9f9,stroke:#333,stroke-width:2px
    A --> B --> C
    title: Git Three States
```

```bash
# Check current state
git status
git status -s                        # Short format
```

## Staging Changes

The staging area lets you craft commits precisely—you don't have to commit everything at once.

:::info What is the Staging Area?
The staging area is a file, generally contained in your Git directory (`.git/index`), that stores information about what will go into your next commit. Its technical name in Git parlance is the **index**, but "staging area" or "cache" are common terms.

Think of it as a preview of your next commit—a place where you assemble changes before making them permanent.
:::

:::tip Committing in Two Phases
Commits should be logical, atomic units of change that represent a specific idea. But not all humans work that way! You might get carried away and solve two or three problems before remembering to commit.

That's OK—Git can handle it. The staging area lets you selectively choose which changes go into each commit, even if they're in the same file.
:::

```bash
# Stage specific files
git add <file>
git add <file1> <file2>

# Stage all changes in current directory
git add .

# Stage all changes (including deletions)
git add -A

# Stage interactively (pick hunks)
git add -p                          # Walk through changes, select y/n

# Unstage file (keep changes in working directory)
git restore --staged <file>         # Git 2.23+
git reset HEAD <file>               # Old way
```

:::warning Interactive Staging
When using `git add -p`, remember that `e` (edit) mode requires understanding diff syntax. The hunk will open in your editor where you can:

- Delete lines starting with `+` to not stage those additions
- Remove the `-` prefix (leaving a space) to not stage those deletions
- Never modify context lines (lines starting with space)
  :::

## Committing

Commits are the building blocks of "save points" within Git's version control. Each commit is a snapshot of your entire repository at a specific point in time.

```bash
# Commit staged changes with message
git commit -m "message"

# Commit with multi-line message (opens editor)
git commit

# Stage all TRACKED files and commit in one step
git commit -am "message"

# Amend last commit (change message or add more changes)
git commit --amend
git commit --amend --no-edit        # Keep same message
```

### Commit Dependency

In Git, **every commit depends on the previous commit**. Each commit stores a reference to its parent(s), forming a chain:

```text
o ← o ← o ← o ← o  (each commit points to its parent)
```

- The **first commit** has no parent
- Merge commits have **two parents** (one from each branch)
- This chain creates an immutable history

### Writing Good Commit Messages

Commit messages should be short, descriptive, and tell a story. When looking through your repository's history, you'll be guided by commit messages.

**Use present tense and imperative mood:**

```bash
# Good examples
git commit -m "Add user authentication module"
git commit -m "Fix null pointer in payment processing"
git commit -m "Update README with setup instructions"

# Bad examples
git commit -m "fixed stuff"          # Too vague
git commit -m "WIP"                  # Not descriptive
git commit -m "asdf"                 # Meaningless
```

:::tip Atomic Commits
Each commit should represent **one logical change**. If you find yourself using "and" in your commit message ("Add login _and_ fix header"), consider splitting it into two commits. This makes it easier to:

- Review changes
- Revert specific changes if needed
- Understand the project's history
  :::

:::warning
Never amend commits that have been pushed to shared branches! Amending changes the commit hash, which causes problems for collaborators.
:::

## Viewing Changes

:::tip Always Know Where You Are
`git status` is your friend—run it often! It shows what branch you're on, what files are staged, modified, or untracked, and suggests commands for common operations. It's a good habit to run it before any commit.
:::

```bash
# Unstaged changes (working dir vs index)
git diff

# Staged changes (index vs last commit)
git diff --staged
git diff --cached                   # Same thing

# Changes between commits
git diff <commit1> <commit2>

# Changes in specific file
git diff <file>
git diff <commit> <file>
```

### Reading Diff Output

```text
diff --git a/file.txt b/file.txt
--- a/file.txt                    # Old version (a/)
+++ b/file.txt                    # New version (b/)
@@ -1,3 +1,4 @@                   # Line range info
 unchanged line
-removed line                     # Lines starting with - were removed
+added line                       # Lines starting with + were added
 unchanged line
```

### Diff Options

| Command                         | Purpose                                          |
| ------------------------------- | ------------------------------------------------ |
| `git diff`                      | Working directory vs staging area                |
| `git diff --staged`             | Staging area vs last commit                      |
| `git diff HEAD`                 | Working directory vs last commit                 |
| `git diff <branch1>..<branch2>` | Differences between two branches                 |
| `git diff <commit> -- <file>`   | Changes to specific file since commit            |
| `git diff --word-diff`          | Highlight changes at word level                  |
| `git diff --stat`               | Summary of files changed and lines added/removed |
| `git diff --check`              | Highlight whitespace errors                      |

## Viewing History

Browse and inspect the evolution of your project files. The commit history tells the story of how your project came to be.

```bash
# Basic log
git log

# Compact one-line format
git log --oneline

# With graph visualization (see branches)
git log --oneline --graph --all

# Show changes in each commit
git log -p
git log --patch                     # Same as -p

# Statistics for each commit
git log --stat                      # Files changed, lines added/removed

# Last n commits
git log -n 5
git log -5                          # Shorthand

# Commits by author
git log --author="name"

# Commits in date range
git log --since="2024-01-01" --until="2024-12-31"
git log --since="2 weeks ago"

# Search commit messages
git log --grep="bug fix"

# Search code changes (the "pickaxe" option)
git log -S "function_name"          # Commits that added/removed this string

# Commits affecting a file
git log -- <file>
git log -p -- <file>                # With diffs
```

### Custom Log Formatting

The `--pretty` option lets you format output. Use `format:` for complete control:

```bash
# Predefined formats
git log --pretty=oneline           # Hash + message on one line
git log --pretty=short             # Hash, author, message
git log --pretty=full              # Hash, author, committer, message
git log --pretty=fuller            # Full with dates

# Custom format
git log --pretty=format:"%h - %an, %ar : %s"
```

**Common format specifiers:**

| Specifier                     | Output                            |
| ----------------------------- | --------------------------------- |
| `%H` / `%h`                   | Full / abbreviated commit hash    |
| `%an` / `%ae`                 | Author name / email               |
| `%cn` / `%ce`                 | Committer name / email            |
| `%ad` / `%ar`                 | Author date (absolute / relative) |
| `%s`                          | Subject (first line of message)   |
| `%b`                          | Body (rest of message)            |
| `%d`                          | Ref names (branches, tags)        |
| `%Cred`, `%Cgreen`, `%Creset` | Colors                            |

### Log Filtering Options

| Option                | Description                    |
| --------------------- | ------------------------------ |
| `-n`                  | Limit to last n commits        |
| `--since`, `--after`  | Commits after date             |
| `--until`, `--before` | Commits before date            |
| `--author`            | Filter by author               |
| `--committer`         | Filter by committer            |
| `--grep`              | Search commit messages         |
| `-S`                  | Commits adding/removing string |
| `--no-merges`         | Exclude merge commits          |
| `-- <path>`           | Commits affecting file/path    |

### Useful Log Aliases

```bash
# Pretty one-line log with graph
git config --global alias.lg "log --oneline --graph --all --decorate"

# Detailed graph with dates and authors
git config --global alias.hist "log --pretty=format:'%C(yellow)%h%Creset %ad | %s%C(auto)%d %C(cyan)[%an]%Creset' --graph --date=short"

# Find recent activity
git config --global alias.recent "log --oneline -20"

# Show branches with last commit
git config --global alias.branches "branch -v"
```

:::tip Navigating Git Log
Git uses `less` as its default pager. Navigate with:

- `j` / `k` or arrows - scroll line by line
- `Space` / `b` - scroll page down/up
- `/pattern` - search forward
- `q` - quit
  :::

## Ignoring Files

Create `.gitignore` in repository root to tell Git which files to ignore:

```gitignore
# Compiled files
*.class
*.o
build/
dist/

# Dependencies
node_modules/
vendor/

# IDE files
.idea/
.vscode/
*.swp
*.swo

# OS files
.DS_Store
Thumbs.db

# Environment files
.env
.env.local
*.local

# Logs
*.log
logs/

# Ignore a file that's already tracked
# (first run: git rm --cached <file>)
```

### .gitignore Locations

| Location                    | Scope               | Shared?         |
| --------------------------- | ------------------- | --------------- |
| `.gitignore` (repo root)    | Repository          | Yes (committed) |
| `.gitignore` (subdirectory) | That directory tree | Yes (committed) |
| `.git/info/exclude`         | Repository          | No (local only) |
| `~/.config/git/ignore`      | All repositories    | No (user only)  |

```bash
# Set up global gitignore
git config --global core.excludesfile ~/.config/git/ignore

# Ignore a file that's already tracked
git rm --cached <file>             # Remove from Git, keep on disk
git rm --cached -r <directory>     # Remove directory recursively
```

:::tip Generate .gitignore Files
**Tools:**

- [gitignore.io](https://www.toptal.com/developers/gitignore) - Generate templates by language/framework/IDE
- [github/gitignore](https://github.com/github/gitignore) - Collection of useful .gitignore templates
  :::

:::info Why a File Isn't Being Ignored
If a file is already tracked by Git, adding it to `.gitignore` won't stop Git from tracking it. You must first untrack it:

```bash
git rm --cached <file>
```

Then commit the change. The file will remain on disk but Git will ignore future changes.
:::

## File Operations

```bash
# Remove file from Git and disk
git rm <file>

# Remove from Git only (keep on disk)
git rm --cached <file>

# Move/rename file
git mv <old> <new>
```

## Inspecting

```bash
# Show commit details
git show <commit>
git show <commit>:<file>            # File at specific commit

# Who changed each line
git blame <file>

# Find commit that introduced a bug (binary search)
git bisect start
git bisect bad                      # Current commit is bad
git bisect good <commit>            # Known good commit
# Git checks out middle, you test, then:
git bisect good                     # or git bisect bad
# Repeat until found
git bisect reset                    # Done
```
