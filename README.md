# Pastebin Lite

A lightweight pastebin built with Next.js — create, view, copy, and delete text/code snippets.

Local development

1. Install dependencies

```powershell
npm install
```

2. Run dev server

```powershell
npm run dev
```

Create & push to GitHub (recommended steps)

1. Initialize git and make initial commit

```powershell
git init
git add .
git commit -m "chore: initial commit - Pastebin Lite"
```

2. Create a GitHub repository (option A: GitHub CLI `gh` required)

```powershell
# using GitHub CLI
gh repo create <your-username>/pastebin-lite --public --source=. --remote=origin --push
```

Option B: Create repository on GitHub website, then add remote and push

```powershell
git remote add origin https://github.com/<your-username>/pastebin-lite.git
git branch -M main
git push -u origin main
```

Notes

- The app stores pastes in `data/pastes.json` by default. Add `data/` to `.gitignore` to avoid committing user content.
- To deploy, consider Vercel or any static Node host.
