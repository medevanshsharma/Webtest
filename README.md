# Devansh Sharma – 3D Artist Portfolio (GitHub Pages)

Plain static website. No build step, no claude.ai needed. Free hosting on GitHub Pages.
Only you can change it – only your GitHub login/token can edit the files.

## Folder map
```
index.html          the website
admin.html          YOUR admin page (add / edit / delete / re-order projects with buttons)
projects.js         the project list (admin.html edits this for you)
site.config.js      your email + social links + software list (edit by hand)
images/ models/ textures/ videos/ logos/     your files
assets/             code + 3D libraries (leave alone)
```

## One-time: connect the admin page
1. Create a **fine-grained access token**: GitHub → your profile photo → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Repository access: **Only select repositories** → choose this portfolio repo.
   - Permissions → Repository permissions → **Contents: Read and write**.
   - Generate and copy the token (GitHub shows it only once).
2. Open `https://YOUR-SITE/admin.html`, check username / repository / branch, paste the token, press **Save & connect**.
3. The token stays in that browser only. On other devices repeat step 2. Use **Forget token** on shared computers. You can delete the token on GitHub any time.

After connecting, the live site (in that browser only) shows a **+ Add / edit projects** button, and every project shows **Edit this project**. Visitors never see these.

## Add / edit a project (no code)
Admin page → **Add new project** → title, categories, description, software (tap chips), images, FBX, texture maps per material (Albedo, Normal, Roughness, Metalness, Emissive, Opacity), turntable video, link → **Save to GitHub**.
A progress bar shows every file uploading. The site updates 1–2 minutes later (hard refresh: Ctrl/Cmd + Shift + R).
You can also Edit, Delete (removes it from the site) and re-order (↑ ↓) from the project list.

Limits: files up to ~25 MB each through the admin page/browser upload. Bigger FBX files: use GitHub Desktop (up to 100 MB).

## Marmoset
`.mview` cannot run on a normal site. Export a turntable video or paste your Marmoset Viewer / ArtStation link into the project.

## Change contact links / logos
Edit `site.config.js` on GitHub (✎ pencil). For a software logo: upload the PNG/SVG into `logos/` and set `logo: "logos/file.png"` for that tool.

## Preview on your computer (optional)
`python3 -m http.server 8000` in this folder, then open http://localhost:8000
