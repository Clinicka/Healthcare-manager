# Put this project on GitHub

Your project already uses Git locally. Follow these steps to back it up online and share it.

## Step 1 — Open Terminal in the project folder

```bash
cd "/Users/anna/Downloads/Health management app"
```

## Step 2 — Check status (optional)

```bash
git status
```

## Step 3 — Save your latest work

If you changed files:

```bash
git add .
git commit -m "Describe what you changed"
```

## Step 4 — Create a new repo on GitHub

1. Go to [https://github.com/new](https://github.com/new)
2. **Repository name:** `healthcare-manager` (or any name you like)
3. Leave it **empty** — do **not** add README, .gitignore, or license (you already have those)
4. Click **Create repository**

## Step 5 — Connect and push

GitHub will show commands. Use these (replace `YOUR_USERNAME` and `REPO_NAME`):

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

Example:

```bash
git remote add origin https://github.com/anna/healthcare-manager.git
git branch -M main
git push -u origin main
```

Sign in when Git asks (browser or personal access token).

## Step 6 — Verify

Refresh your GitHub repo page — you should see all project files.

---

## Later: save new changes

```bash
cd "/Users/anna/Downloads/Health management app"
git add .
git commit -m "Short description of your changes"
git push
```

---

## If `remote origin` already exists

```bash
git remote -v
```

To change the URL:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

---

## What is NOT uploaded (on purpose)

These stay on your computer only (see `.gitignore`):

- `node_modules/` — reinstall with `npm install`
- `dist/` and `release/` — rebuild with `npm run build`
- `.env` files — private API keys

---

## Build Windows MSIX on GitHub

After pushing, go to **Actions** → **Build Windows MSIX** → **Run workflow** to create a `.msix` file without a Windows PC.
