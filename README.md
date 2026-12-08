# Francesco Presti

My link page: playlists, shop and film diary. Built with React and Vite, published with GitHub Pages.

## Put it on GitHub (replacing the old site)

1. Open your existing repository on github.com.
2. Delete the old files: select them, or open each file and use the trash icon. Keep the repository itself.
   If you use a custom domain, keep the `CNAME` file and move it into `public/` instead.
3. Click **Add file > Upload files** and drag in **everything inside this folder**,
   including the `.github` folder. Commit to `main`.
4. Go to **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
5. Open the **Actions** tab. The "Deploy to GitHub Pages" run builds and publishes the site
   in about a minute. Every later upload to `main` publishes again on its own.

If the `.github` folder doesn't upload: **Add file > Create new file**, name it
`.github/workflows/deploy.yml`, and paste the contents of that file from this folder.

## Work on it locally

Needs Node.js (LTS, from nodejs.org). In this folder:

```
npm install
npm run dev
```

Then open http://localhost:5173. Saved changes show up instantly.

`npm run build` makes the finished site in `dist/`, if you ever want to host it somewhere else.

## Where things are

- `src/data/content.js`: playlists, links and all text in English and Italian. Add a playlist here.
- `src/components/`: one file per part of the page
- `src/hooks/useFloat.js`: the floating motion (pointer depth, drift, phone tilt, scroll-spinning records)
- `src/hooks/useSleeve.js`: the record that follows the pointer on desktop
- `src/styles.css`: all styles
- `public/assets/`: images, font, video, sounds and CVs. Files here keep the same web address,
  for example `assets/CV/CV_Presti_Francesco_ENG.pdf`.
