# Check the Git version
git --version

# Create project and initialize repository
mkdir full-stack-development-lab
cd full-stack-development-lab
git init -b main

# Connect remote
git remote add origin https://github.com/yatharthbajare/full-stack-development-lab.git

# Create index.html and style.css in this folder, then stage and commit
cd Experiment-10-Git-and-Version-Control/website
git status
git add .
git commit -m "Add sample website for Experiment 10"

# Create a feature branch, add home.html and commit
git checkout -b feature-home
git add .
git commit -m "Add home page"

# Merge into main
git checkout main
git merge feature-home

# Create a second branch, add contact.html and commit
git checkout -b feature-contact
git add .
git commit -m "Add contact page"

# Merge into main
git checkout main
git merge --no-ff feature-contact -m "Merge branch feature-contact"

# Push to the remote
git push origin main feature-home feature-contact

# View history
git log --oneline --graph
git status
