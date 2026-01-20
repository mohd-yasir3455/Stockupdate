# Fix GitHub Authentication Error

You got: `Permission denied (403)`

This means GitHub doesn't recognize your credentials. Fix it with a **Personal Access Token**:

## Step 1: Create Personal Access Token on GitHub

1. Go to https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: `StockUpdate`
4. Check these boxes:
   - ✅ `repo` (full control of private repositories)
   - ✅ `read:user`
5. Click "Generate token"
6. **Copy the token** (you'll only see it once!)

## Step 2: Store Token Locally

Run this command in terminal:
```bash
git config --global credential.helper store
```

## Step 3: Push to GitHub

In the same terminal, run:
```bash
cd /home/yasir/Desktop/General/Yasir/StockUpdate
git push -u origin main
```

When prompted:
- **Username**: `mohd-yasir3455`
- **Password**: Paste your Personal Access Token (not your GitHub password!)

## Step 4: Verify

Go to https://github.com/mohd-yasir3455/stockupdate and you should see all your files!

## If Still Having Issues

Alternative: Use SSH keys (more secure, no password needed):
1. Generate SSH key: `ssh-keygen -t ed25519 -C "your@email.com"`
2. Add it to GitHub: https://github.com/settings/ssh/new
3. Change remote to SSH:
   ```bash
   git remote set-url origin git@github.com:mohd-yasir3455/stockupdate.git
   git push -u origin main
   ```

---

**Once pushed successfully**, you can deploy to Vercel immediately! 🚀
