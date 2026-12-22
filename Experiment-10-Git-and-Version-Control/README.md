# Experiment 10: Git and Version Control

A sample web project used to practise commits, branches, merges and pushing to a remote repository.

**Technologies:** Git, GitHub

**Demo repository:** https://github.com/yatharthbajare/fsd-git-demo

## Branches in the demo repository

| Branch | Purpose |
|---|---|
| `main` | Final merged project |
| `feature-home` | Adds the home page (fast-forward merge) |
| `feature-contact` | Adds the contact page (merged with `--no-ff`, which creates a merge commit) |

## Commands

The full list is in [`commands.sh`](commands.sh). It is a record of the steps; the HTML files were created between the commands.

## Output

**Creating the repository**

![Creating the repository](screenshots/1_create_repository.png)

**Status, staging and first commit**

![Status, staging and first commit](screenshots/2_initial_commit.png)

**Feature branch**

![Feature branch](screenshots/3_feature_branch.png)

**Merging into main**

![Merging into main](screenshots/4_merge.png)

**Error handling**

![Error handling](screenshots/5_error_handling.png)

**Second branch and merge commit**

![Second branch and merge commit](screenshots/6_second_merge.png)

**Pushing to GitHub**

![Pushing to GitHub](screenshots/7_push_remote.png)

**Commit history**

![Commit history](screenshots/8_history.png)
