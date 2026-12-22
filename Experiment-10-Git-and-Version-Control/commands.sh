# Check the Git version
git --version

# Create project
mkdir fsd-git-demo
cd fsd-git-demo

# Initialize repository
git init -b main

# Create index.html and style.css, then stage and commit
git status
git add .
git commit -m "Initial commit"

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

# Connect remote and push
git remote add origin https://github.com/yatharthbajare/fsd-git-demo.git
git push -u origin main
git push origin feature-home feature-contact

# View history
git log --oneline --graph --all
git status
git remote -v
