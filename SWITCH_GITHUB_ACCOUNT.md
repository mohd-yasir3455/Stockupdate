# Push to Different GitHub Account

Follow these steps to push your code to a different GitHub account:

## Step 1: Change the Remote URL

Replace `YOUR-NEW-USERNAME` with your actual GitHub username:

```bash
cd /home/yasir/Desktop/General/Yasir/StockUpdate
git remote set-url origin https://github.com/YOUR-NEW-USERNAME/stockupdate.git
```

OR if you want a different repository name:
```bash
git remote set-url origin https://github.com/YOUR-NEW-USERNAME/your-repo-name.git
```

## Step 2: Clear Old Git Credentials (Optional but Recommended)

This removes cached credentials from the old account:

```bash
git config --global --unset credential.helper
git credential reject https://github.com
```

## Step 3: Configure New Account Credentials

Set git to ask for password each time (so you can use new account):

```bash
git config --global credential.helper store
```

## Step 4: Push to New Account

```bash
git push -u origin main
```

When prompted:
- **Username**: Your new GitHub username
- **Password**: Your Personal Access Token (or GitHub password)

## Step 5: Create Repository on GitHub First

Before pushing, make sure the repository exists:
1. Go to https://github.com/new
2. Create a new repository with the same name: `stockupdate`
3. Make it **Public** (for Vercel free tier)
4. Do NOT initialize with README (your code has it)

## After Successful Push

Your repo will be at: `https://github.com/YOUR-NEW-USERNAME/stockupdate`

Then deploy to Vercel:
1. Go to https://vercel.com/new
2. Import the new GitHub repository
3. Add env var: `VITE_FINNHUB_API_KEY = d5nlas9r01ql6sfs8tc0d5nlas9r01ql6sfs8tcg`
4. Deploy! 🚀

---

**Example** (replace with your actual username):
```bash
git remote set-url origin https://github.com/yasir-username/stockupdate.git
git config --global credential.helper store
git push -u origin main
```
