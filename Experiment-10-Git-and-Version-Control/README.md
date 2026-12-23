# Experiment 10: Git and Version Control

A sample web project used to practise commits, branches, merges and pushing to a remote repository.

**Technologies:** Git, GitHub

The branches and merges were done in this repository, using the sample website in [`website`](website).

## Files

| File | Purpose |
|---|---|
| `website/` | Sample website: start, home and contact pages |
| `commands.sh` | List of the Git commands used |

## Branches

| Branch | Purpose |
|---|---|
| `main` | Final merged project |
| [`feature-home`](https://github.com/yatharthbajare/full-stack-development-lab/tree/feature-home/Experiment-10-Git-and-Version-Control/website) | Adds the home page (fast-forward merge) |
| [`feature-contact`](https://github.com/yatharthbajare/full-stack-development-lab/tree/feature-contact/Experiment-10-Git-and-Version-Control/website) | Adds the contact page (merged with `--no-ff`, which creates a merge commit) |

`commands.sh` is a record of the steps; the HTML files were created between the commands.

## Output

**Git version and remote repository**

![Git version and remote repository](screenshots/1_git_version_and_remote.png)

**Status, staging and first commit**

![Status, staging and first commit](screenshots/2_first_commit.png)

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
