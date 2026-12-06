---
name: kush-portfolio-manager
description: >-
  Manages, edits, and deploys Kush Kumar's performance creative studio portfolio website
  (https://kushkumar.online) from GitHub repository kushkumar-portfolio-live to Vercel.
  Use whenever Kush asks to upload a new video or image ad, add or customize sections/categories,
  update pricing or copy, optimize large (20 MB+) videos, or push portfolio updates live.
---

# Kush Kumar Portfolio Manager (`kushkumar.online`)

Always follow this workflow when updating Kush Kumar's portfolio website in any session.

## 1. Repository, Hosting & Connections

- **Local repository path**: `C:\Users\Admin\.gemini\antigravity\scratch\kushkumar-portfolio-live`
- **GitHub remote (`origin`)**: `https://github.com/kushkumarofficial23-ctrl/kushkumar-portfolio-live.git` (branch `main`)
- **Production domain**: `https://kushkumar.online` (auto-deploys on Vercel Free Hobby Plan whenever commits land on `main`)
- **GitHub auth**: Cached in Windows Git Credential Manager for `kushkumarofficial23-ctrl`. Always run `git` commands non-interactively with `$env:GIT_TERMINAL_PROMPT = "0"` and `$env:GCM_INTERACTIVE = "never"` in PowerShell so commands never hang if credentials ever expire.
- **Note on `npm` on Windows PowerShell**: Run `npm.cmd` (not `npm`, since `npm.ps1` is blocked by execution policy).

## 2. Key File Map

| Purpose | File |
| :--- | :--- |
| Ad catalog, categories (`FILTERS`), `WORK` (`isNew?: boolean`), `CREATOR_STORIES` | `src/data/portfolio-ads.ts` |
| Homepage layout, hero, capabilities, workflow, comparison, pricing (`TIERS`), FAQ, contact | `src/routes/index.tsx` |
| Root document `<head>`, title, meta description, blank favicon (`data:,`), error boundaries | `src/routes/__root.tsx` |
| Video/still card component (`9:16`, `muted loop playsInline controls`) | `src/components/portfolio/VideoCard.tsx` |
| Framer Motion animations (`Tilt`, `Reveal`) | `src/components/portfolio/motion.tsx` |
| Global theme tokens & Tailwind v4 CSS | `src/styles.css` |
| Vite + TanStack Start + Nitro config | `vite.config.ts` |
| Vercel framework preset (`tanstack-start`) | `vercel.json` |
| Automated ad uploader script | `scripts/add-ad.mjs` |
| Local drop folder (gitignored drafts) | `ad-inbox/` |

## 3. Adding New Video or Image Ads

1. Inspect existing categories by reading `src/data/portfolio-ads.ts` or running:
   `node scripts/add-ad.mjs --list`
2. Use `scripts/add-ad.mjs` (or edit `src/data/portfolio-ads.ts` cleanly) with:
   ```powershell
   node scripts/add-ad.mjs --file "<path-to-video-or-image>" --title "<Ad Title>" --category "<Category>" --tag "<Hook Tag>" --metric "<Metric / Format>"
   ```
   - Add `--story` to also feature the ad in **Creator Stories**.
   - Add `--new` to set `isNew: true` on the entry (when adding at top) and display the **NEW** badge on the card.
   - Add `--add-category` if Kush requests a brand-new category filter pill. Always reuse an existing category in `FILTERS` when one fits (current categories include `Skincare & Beauty`, `Fashion & Apparel`, `Food & Beverage`, `Jewellery & Luxury`, `Attar & Fragrance`, `Local Business & Storefront`, `Tech & Gadgets`, `Home & Living`, `Incense & Agarbatti`, and `Introduction`).
   - Add `--position top` (default) or `--position bottom` to control placement in the grid.
   - Keep filenames (`snake_case`), titles, tags, metrics, and categories **100% free of client brand/company names**.
3. **Handling large (20 MB+) videos**:
   - GitHub and Vercel Hobby support single static files up to 100 MB (Vite bundles `src/assets/*.mp4` as CDN static assets, not inside the serverless function).
   - If `ffmpeg` is installed on the machine, `scripts/add-ad.mjs` automatically optimizes videos > 8 MB to 1080p H.264 + AAC with `-movflags +faststart` (~3–6 MB for fast mobile playback and lower Vercel 100 GB/mo bandwidth usage), unless `--no-compress` is explicitly requested.
   - If `ffmpeg` is not installed, `scripts/add-ad.mjs` copies the `.mp4` directly into `src/assets/` cleanly up to 95 MB.

## 4. Customizing Any Website Section

- **Copy, pricing (`TIERS`), contact links, workflow, FAQ, or new sections**: Edit `src/routes/index.tsx` while preserving the existing editorial aesthetic, dark/paper section cadence, typography (`Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`), and theme tokens in `src/styles.css`.
- **Never reintroduce Lovable branding**: Keep `package.json`, `vite.config.ts`, `src/routes/__root.tsx`, and `public/` free of any `lovable.dev`, `lovableproject.com`, `lovable-tagger`, or Lovable favicons. Keep `{ rel: "icon", href: "data:," }` in `src/routes/__root.tsx` unless Kush provides a custom brand icon.

## 5. Mandatory Verification & Deploy Protocol

Before reporting any change as complete:
1. Run TypeScript check and full production build:
   ```powershell
   npm.cmd run typecheck; if ($LASTEXITCODE -eq 0) { npm.cmd run build }
   ```
2. Check `git status --short` so only intended files and `src/assets/*` are staged.
3. Commit and push non-interactively to `origin main`:
   ```powershell
   $env:GIT_TERMINAL_PROMPT = "0"; $env:GCM_INTERACTIVE = "never"
   git add <changed-files>
   git commit -m "<clear concise message>"
   git push origin main
   ```
4. Confirm `git ls-remote origin refs/heads/main` matches `git rev-parse HEAD` and remind Kush that Vercel auto-deploys `https://kushkumar.online` from `main`.
