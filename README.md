# Santhosh C — GitHub / Netlify Portfolio

This is a ready-to-publish **static Netlify version** of your portfolio. It retains the portrait, eight-photo gallery, skill animations, Beyond the Charts, social links, and Grow With Me form.

## Upload to GitHub
1. Unzip this archive.
2. Create a new GitHub repository (for example `santhosh-portfolio`).
3. Choose **Add file → Upload files**. Upload **all files and the `assets` folder from inside this extracted folder** to the repository root, then commit. Do NOT upload just the ZIP.
4. GitHub repository root should show `index.html`, `netlify.toml`, `success.html`, and the `assets/` folder.

## Deploy on Netlify
1. Go to https://app.netlify.com and sign in.
2. Choose **Add new project → Import an existing project → GitHub**.
3. Select your repository.
4. Set **Build command: leave empty** and **Publish directory: .** (a single dot). Netlify should auto-read `netlify.toml`.
5. Click **Deploy**. Netlify generates a `*.netlify.app` URL.
6. In Netlify, open **Forms** to review applications. Forms may require enabling the feature under your plan/settings; test the published form once.

## Change content
- `index.html`: edit written text, homepage, skills, About and contact links.
- `assets/`: replace picture files while keeping their filenames, or update image paths in `index.html`.
- `assets/*.css` and `assets/*.js`: colors, animations, visual effects, gallery behavior.
- Recommit GitHub changes; Netlify automatically deploys new versions.

## Important differences from your original site
- The **password-protected Admin Dashboard is not supported by this static export**. It needs server-side authentication and a database; uploading a static site cannot enable it. The static site is editable via GitHub/VS Code, not a web dashboard.
- The **Grow With Me form uses Netlify Forms**, not the original Cloudflare D1 database. Submissions are visible in Netlify Forms; the form does not send them to the original site's database.
- This is a separate deployment from your existing ChatGPT-hosted URL. Changes here do not update the original site.
- Do not commit passwords, environment files or private applicant data to GitHub.
