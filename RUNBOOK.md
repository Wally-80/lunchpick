# LunchPick Runbook

This runbook provides instructions for the deployment, maintenance, and basic troubleshooting of the LunchPick application.

## 🚀 Deployment

### General Strategy
As a static application, LunchPick can be hosted on any static web server or hosting service (GitHub Pages, Vercel, Netlify, Firebase Hosting).

### Deploying to GitHub Pages
1. Ensure all changes are committed and pushed to `main`.
2. Go to Repository Settings > Pages.
3. Select "Deploy from a branch" and choose `main`.
4. The site will be live at `https://[username].github.io/lunchpick/`.

## 🛠️ Maintenance

### Updating Food Options
1. Open `app.js`.
2. Locate the `foods` array at the top of the file.
3. Add new objects in the format: `{ name: 'Food Name', emoji: '🔍' }`.
4. Test locally before pushing.

### Modifying Theme Colors
1. Open `style.css`.
2. Modify the CSS variables in the `:root` pseudo-class (e.g., `--primary-gradient`).

## 🔍 Troubleshooting

### App Not Loading
- Check if all files (`index.html`, `app.js`, `style.css`) are in the same directory.
- Verify that the browser console doesn't show 404 errors for scripts or styles.

### Animations Feel Sluggish
- Ensure the browser supports `backdrop-filter` and `transform` hardware acceleration.
- Check "Reduced Motion" settings on the operating system.

## 🔄 Rollback Procedure
If a deployment fails or introduces a critical bug:
1. Identify the last stable commit ID: `git log`.
2. Reset `main` to the stable commit: `git reset --hard [COMMIT_ID]`.
3. Force push to the remote repository: `git push origin main --force`.
