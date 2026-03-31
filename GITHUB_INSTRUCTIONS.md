# GitHub Repository Setup & Push Instructions

## 📋 Step-by-Step Guide to Push Your Project to GitHub

### Step 1: Create a GitHub Repository

1. Go to **https://github.com** and sign in
2. Click **"New"** button (top-left, next to "Your repositories")
3. Fill in the repository details:
   - **Repository name:** `skill-12` or `student-management-system`
   - **Description:** Full-Stack CRUD Application with React & Spring Boot
   - **Visibility:** Public (so it can be shared)
   - Click **"Create repository"**
4. **DO NOT** initialize with README (we already have one)

### Step 2: Copy Repository URL

After creating, you'll see the repository URL. It will look like:
```
https://github.com/YOUR_USERNAME/skill-12.git
```

Copy this URL for the next step.

### Step 3: Initialize & Push from Your Local Machine

Open PowerShell/Command Prompt in the project root (`skill-12` folder):

```bash
# Navigate to the project folder
cd "d:\SEM 4\Full Stack\SpringBootPrograms\skill-12"
```

#### Option A: If this is a NEW repository (no git initialized yet)

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Full-Stack CRUD Application with React and Spring Boot"

# Add remote repository (replace with your GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/skill-12.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Option B: If git is already initialized

```bash
# Check existing remote
git remote -v

# If remote doesn't exist, add it
git remote add origin https://github.com/YOUR_USERNAME/skill-12.git

# Or if it exists but is wrong, update it
git remote set-url origin https://github.com/YOUR_USERNAME/skill-12.git

# Add all changes
git add .

# Commit changes
git commit -m "Initial commit: Full-Stack CRUD Application"

# Push to GitHub
git push -u origin main
```

### Step 4: Verify on GitHub

1. Go to your GitHub repository URL
2. Refresh the page
3. You should see all your files:
   - `backend/` folder
   - `frontend/` folder
   - `README.md`
   - `SETUP_GUIDE.md`
   - `.gitignore`

---

## 📦 Repository Structure on GitHub

Your repository should have this structure:

```
skill-12/
├── .gitignore                           # Git ignore file
├── README.md                            # Project documentation
├── SETUP_GUIDE.md                       # Setup instructions
├── backend/                             # Spring Boot REST API
│   ├── src/
│   ├── target/                          # (ignored by .gitignore)
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   └── ...
└── frontend/                            # React application
    ├── src/
    ├── node_modules/                    # (ignored by .gitignore)
    ├── dist/                            # (ignored by .gitignore)
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── ...
```

---

## 🔄 Making Changes & Pushing Updates

After the initial push, to push new changes:

```bash
# Check what files changed
git status

# Add all changes
git add .

# Commit with meaningful message
git commit -m "Add feature: student search functionality"

# Push to GitHub
git push
```

---

## ✅ First-Time GitHub Setup

If you haven't configured Git before:

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"

# Verify
git config --global --list
```

---

## 🔐 Authentication

### For HTTPS (Recommended for Beginners)

GitHub now requires **Personal Access Tokens** instead of passwords:

1. Go to **GitHub** → Settings → Developer settings → Personal access tokens
2. Click **"Generate new token"**
3. Name it: `git-cli-token`
4. Select scopes: `repo`, `read:user`, `user:email`
5. Click **"Generate token"**
6. **Copy and save the token** (you won't be able to see it again)
7. When pushing, use the token as password:
   ```bash
   git push
   # GitHub username: YOUR_USERNAME
   # GitHub password: (paste your token here)
   ```

### For SSH (More Secure, Alternative)

1. Generate SSH key:
   ```bash
   ssh-keygen -t ed25519 -C "your.email@example.com"
   # Press Enter for default location
   # Enter passphrase (optional)
   ```

2. Add key to GitHub:
   - Go to **Settings** → **SSH and GPG keys**
   - Click **"New SSH key"**
   - Paste contents of `~/.ssh/id_ed25519.pub`

3. Clone/push using SSH:
   ```bash
   git remote set-url origin git@github.com:YOUR_USERNAME/skill-12.git
   ```

---

## 📝 Writing Good Commit Messages

### Commit Message Format

```
<type>: <subject>

<body>
```

### Examples

```bash
# Good
git commit -m "feat: Add student search functionality"
git commit -m "fix: Resolve CORS error in API requests"
git commit -m "docs: Update README with API documentation"
git commit -m "refactor: Reorganize StudentService methods"

# Bad
git commit -m "update files"
git commit -m "fixed stuff"
```

### Types

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code formatting (no logic change)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Dependency updates, build changes

---

## 🌳 Branches & Pull Requests

### Create a New Branch

```bash
# Create and switch to new branch
git checkout -b feature/student-search

# Make your changes
# Then add and commit
git add .
git commit -m "feat: Add student search functionality"

# Push the branch
git push -u origin feature/student-search
```

### Create Pull Request

1. Go to GitHub repository
2. You'll see a **"Compare & pull request"** button
3. Click it and add description
4. Click **"Create pull request"**

---

## 🔍 Useful Git Commands

```bash
# Check git status
git status

# View commit history
git log
git log --oneline

# See changes in a file
git diff filename

# Undo uncommitted changes
git checkout -- filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View all branches
git branch -a

# Switch branches
git checkout branch-name

# Delete a branch
git branch -d branch-name

# See remote URLs
git remote -v

# Update from remote
git pull origin main
```

---

## 🚀 Pushing from VS Code

1. Open project in VS Code
2. Click **Source Control** (left sidebar)
3. Stage changes (or click "Stage All")
4. Enter commit message
5. Click **Commit** button
6. Click **Sync Changes** to push

---

## ✨ GitHub Repository Best Practices

✅ **DO:**
- Add meaningful README
- Document setup instructions
- Use descriptive commit messages
- Create branches for features
- Keep .gitignore updated
- Add LICENSE file
- Add GitHub Actions for CI/CD

❌ **DON'T:**
- Push sensitive information (passwords, API keys)
- Include build artifacts (target/, node_modules/)
- Make huge commits
- Force push to main branch
- Leave comments with sensitive data

---

## 📋 Pre-Push Checklist

Before pushing, verify:

- [ ] Backend builds successfully: `mvnw clean package -DskipTests`
- [ ] Frontend builds successfully: `npm run build`
- [ ] Both servers run without errors
- [ ] CRUD operations work in browser
- [ ] `.gitignore` is configured properly
- [ ] Sensitive files are not included
- [ ] README and SETUP_GUIDE are complete
- [ ] Code has meaningful comments

---

## 🎓 Understanding Your Repository

After pushing to GitHub:

**README.md** - First thing people see when visiting your repository
**SETUP_GUIDE.md** - Detailed instructions on how to run the project
**.gitignore** - Prevents large/sensitive files from being uploaded
**backend/** - Contains all Spring Boot source code
**frontend/** - Contains all React source code

---

## 🔗 Share Your Repository

After pushing successfully, share the repository URL:

```
https://github.com/YOUR_USERNAME/skill-12
```

You can:
1. Share the URL with others
2. Add to resume/portfolio
3. Collaborate with team members
4. Deploy from GitHub to production

---

## 📞 Troubleshooting GitHub Push

### Error: "fatal: not a git repository"
```bash
# Initialize git
git init
```

### Error: "fatal: origin does not appear to be a 'git' repository"
```bash
# Set correct remote
git remote set-url origin https://github.com/YOUR_USERNAME/skill-12.git
```

### Error: "Authentication failed"
```bash
# Use personal access token instead of password
# Or set up SSH keys
```

### Error: "rejected...because the remote contains work that you do not have locally"
```bash
# Pull before pushing
git pull origin main
# Then push
git push origin main
```

### Large files are rejected
```bash
# Files > 100MB are rejected by GitHub
# Check .gitignore and remove: target/, node_modules/, dist/
git rm --cached -r target/
git rm --cached -r node_modules/
git commit -m "Remove large directories"
git push
```

---

## ✅ Success Checklist

- [ ] Created GitHub account (if needed)
- [ ] Created new repository on GitHub
- [ ] Initialized git in project folder
- [ ] Added all files with `git add .`
- [ ] Created initial commit with `git commit`
- [ ] Added remote with `git remote add origin`
- [ ] Pushed to GitHub with `git push`
- [ ] Verified files are on GitHub repository
- [ ] Repository URL works and is accessible
- [ ] README and SETUP_GUIDE are visible

---

### 🎉 Congratulations! Your Project is Now on GitHub!

Your full-stack Student Management System is ready to be shared and deployed!

**Next Steps:**
1. Share your repository URL
2. Consider adding CI/CD with GitHub Actions
3. Deploy backend to hosting service
4. Deploy frontend to static hosting
5. Keep pushing updates and improvements

---

**Happy Coding! And welcome to GitHub! 🚀**
