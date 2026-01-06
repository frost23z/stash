---
sidebar_position: 4
sidebar_label: Data Model
description: Understanding Git's internal structure—objects, references, and the directed acyclic graph.
---

# Data Model

Git is a **content-addressable filesystem**. At its core is a simple key-value data store. You can insert any kind of content into a Git repository, and Git will hand you back a unique key you can use later to retrieve that content.

Understanding this data model transforms commands from magic incantations into logical operations on a graph.

## Object Types

Git stores everything as **content-addressed objects** identified by SHA-1 hash. There are four object types:

| Type       | Purpose                                     |
| ---------- | ------------------------------------------- |
| **Blob**   | File contents (raw bytes)                   |
| **Tree**   | Directory structure (maps names to objects) |
| **Commit** | Snapshot with metadata (author, message)    |
| **Tag**    | Annotated reference to a commit             |

### Blob (Binary Large Object)

A blob stores file contents—just raw bytes. Critically, **blobs store no metadata about their content**—no filename, no permissions, nothing. That's handled by trees.

```text
blob = array<byte>
```

The same content always produces the same blob hash, no matter:

- Where the file is located
- What the file is named
- When it was created
- Which repository it's in

This means identical files across commits, branches, or even different repositories worldwide are stored only once.

```bash
# See what hash Git will assign to content
$ echo 'Hello, world!' | git hash-object --stdin
af5626b4a114abcb82d63db7c8082c3c4756e51b

# You'll get the SAME hash on ANY computer
```

### Tree (Directory Structure)

A tree maps names to blobs or other trees. It solves the problem of storing filenames and allows you to store a group of files together.

```text
tree = map<string, tree | blob>
```

A tree object contains entries, each with:

- Mode (file permissions)
- Type (blob or tree)
- SHA-1 hash (pointer to the content)
- Filename

Example tree structure:

```text
<root> (tree)
├── README (blob)     → "Hello world"
├── Rakefile (blob)   → build instructions
└── lib/ (tree)
    └── code.rb (blob) → actual code
```

```bash
# View a tree's contents
$ git cat-file -p master^{tree}
100644 blob a906cb...    README
100644 blob 8f9413...    Rakefile
040000 tree 99f1a6...    lib
```

Trees correspond to UNIX directory entries; blobs correspond to file contents.

### Commit (Snapshot + Metadata)

A commit ties everything together. It's the unit of history in Git.

```text
commit = {
    tree: hash,              // Root tree of this snapshot
    parents: array<hash>,    // Previous commits (0, 1, or multiple for merges)
    author: string,          // Who wrote the changes
    committer: string,       // Who committed (can differ)
    message: string          // Why this change was made
}
```

```bash
# View a commit's structure
$ git cat-file -p HEAD
tree d8329fc1cc938780ffdd9f94e0d364e0ea74f579
parent cac0cab538b970a37ea1e769cbbde608743bc96d
author Scott Chacon <schacon@gmail.com> 1243040974 -0700
committer Scott Chacon <schacon@gmail.com> 1243040974 -0700

Second commit
```

**Key insight**: A commit doesn't store diffs. It stores a pointer to a complete snapshot (the root tree). Git computes diffs on the fly when needed.

### Tag (Annotated Reference)

An annotated tag is an object that points to a commit with additional metadata:

```text
tag = {
    object: hash,           // The commit being tagged
    type: "commit",         // Object type being tagged
    tag: string,            // Tag name (e.g., "v1.0.0")
    tagger: string,         // Who created the tag
    message: string         // Tag annotation/description
}
```

Lightweight tags are simply refs (not objects)—they point directly to a commit without additional metadata.

```bash
# View an annotated tag object
$ git cat-file -p v1.0.0
object 0576e342a9a06a9142bf0a3c1d4e2d3f8a9b0c1d
type commit
tag v1.0.0
tagger Jane Doe <jane@example.com> 1609459200 +0000

Release version 1.0.0
```

## Content Addressing

Every object is stored by its SHA-1 hash—a 40-character checksum of the content plus a header:

```text
objects = map<hash, object>

store(object):
    hash = sha1(type + size + content)
    objects[hash] = compress(object)
    return hash

load(hash):
    return decompress(objects[hash])
```

:::info Why SHA-1?

- **Identical content = identical hash**: Automatic deduplication across entire repository
- **Any change = different hash**: Integrity verification built in
- **Objects are immutable**: History can't be secretly altered
- **Unique identification**: The hash is a universally unique name for that content

You will get the same hash for the same content on any computer, in any repository, anywhere in the world.
:::

### Viewing Objects

```bash
# Show object type
git cat-file -t <hash>

# Show object contents
git cat-file -p <hash>

# Show object size
git cat-file -s <hash>

# Example: inspect what's in your repository
$ find .git/objects -type f | head -3
.git/objects/05/63f77d884e4f79ce95117e2d686d7d6e282887
.git/objects/58/8483b99a46342501d99e3f10630cfc1219ea32
.git/objects/af/5626b4a114abcb82d63db7c8082c3c4756e51b

# Check what each object is
$ git cat-file -t 588483b
commit
$ git cat-file -t 0563f77
tree
$ git cat-file -t af5626b
blob
```

## References (Refs)

Hashes are 40 hex characters - not human-friendly. References solve this:

```text
references = map<string, hash>
```

### Types of Refs

| Ref Type       | Description                        | Mutable? |
| -------------- | ---------------------------------- | -------- |
| **Branch**     | Points to latest commit in a line  | Yes      |
| **Tag**        | Points to specific commit          | No       |
| **HEAD**       | Points to current branch or commit | Yes      |
| **Remote ref** | Tracks remote branch state         | By fetch |

### HEAD

HEAD is special - it usually points to a branch (not directly to a commit):

```text
HEAD → refs/heads/main → abc123...
```

When HEAD points directly to a commit (not a branch), you're in **detached HEAD** state.

## The DAG (Directed Acyclic Graph)

History is a DAG where each commit points to its parent(s):

```text
o ← o ← o ← o        Linear history
        ↑
        └─ o ← o     Branch (diverged)


o ← o ← o ← o ← o    After merge (two parents)
        ↖     ↗
         o ← o
```

### Key Properties

1. **Directed**: Commits point to parents (backwards in time)
2. **Acyclic**: No commit can be its own ancestor
3. **Immutable nodes**: Commits never change; "edits" create new commits
4. **Mutable refs**: Branches/tags can move to point elsewhere

## Pseudocode Summary

```text
type blob = array<byte>
type tree = map<string, tree | blob>
type commit = struct {
    parents: array<commit>
    author: string
    committer: string
    message: string
    snapshot: tree
}
type tag = struct {
    object: commit
    name: string
    tagger: string
    message: string
}
type object = blob | tree | commit | tag

// All objects stored by hash
objects = map<string, object>

// Human-readable names for hashes
references = map<string, string>
```

## Repository = Objects + References

On disk, Git stores:

1. **Objects** (`.git/objects/`) - blobs, trees, commits
2. **References** (`.git/refs/`) - branches, tags
3. **HEAD** (`.git/HEAD`) - current position

That's it. Every `git` command manipulates this structure.

## The .git Directory Structure

When you run `git init`, Git creates a hidden `.git` folder. Here's what's inside:

### Folders

| Directory       | Purpose                                                                     |
| --------------- | --------------------------------------------------------------------------- |
| `objects/`      | All Git data—commits, trees, blobs, tags (content-addressed storage)        |
| `refs/`         | Branch and tag pointers (`refs/heads/` for branches, `refs/tags/` for tags) |
| `refs/remotes/` | Remote tracking branches                                                    |
| `hooks/`        | Scripts triggered by Git events (pre-commit, post-merge, etc.)              |
| `info/`         | Repository-specific info (e.g., `exclude` for local-only ignores)           |
| `logs/`         | History of branch and HEAD movements (used by reflog)                       |

### Files

| File             | Purpose                                                      |
| ---------------- | ------------------------------------------------------------ |
| `HEAD`           | Points to current branch (e.g., `ref: refs/heads/main`)      |
| `config`         | Repository-specific configuration settings                   |
| `index`          | Staging area information (what will go into the next commit) |
| `description`    | Used by GitWeb (rarely relevant)                             |
| `packed-refs`    | Optimized storage for references (appears after `git gc`)    |
| `ORIG_HEAD`      | Previous HEAD position (used in reset/merge operations)      |
| `FETCH_HEAD`     | Info from last fetch operation                               |
| `COMMIT_EDITMSG` | Last commit message (for reference)                          |

### Inspecting Git Internals

```bash
# View raw commit object
git show -s --pretty=raw <commit-hash>

# View tree object contents (directory listing)
git ls-tree <tree-id>

# View file content from blob
git show <blob-id>

# Inspect any object
git cat-file -p <object-id>     # Pretty print
git cat-file -t <object-id>     # Show type
git cat-file -s <object-id>     # Show size

# List all objects in repository
find .git/objects -type f | head -5
```

:::tip Think in Terms of the Graph
When running any command, ask: "What does this do to the DAG?"

- `git commit` → adds node, moves branch pointer
- `git branch` → creates new pointer
- `git checkout` → moves HEAD
- `git merge` → creates node with multiple parents
- `git rebase` → copies nodes to new location
  :::
