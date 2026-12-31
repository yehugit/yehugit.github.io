# Ye Hu's website

Source for the academic website of Ye Hu, built with [Astro](https://astro.build). Every change pushed to `main` is published automatically by GitHub Pages.

## Where things are

| To change | Edit |
|---|---|
| Papers, abstracts, one-line findings | `src/data/papers.json` |
| Honors, working papers, profile links, playlists | `src/data/site.js` |
| Marketing Analytics lecture videos | `src/data/lectures.js` |
| Page text | the matching file in `src/pages/` |
| Games | one folder per game in `public/games/`, listed in `src/pages/games.astro` |
| Google Analytics (all sites under dryehu.com) | `public/analytics.js` |
| Colors and type | `src/styles/global.css` |
| Posters | `public/posters/` (1024 x 1536) and `public/posters/small/` (600 x 900), named after the paper's `slug` |

## Address

The site is served at https://dryehu.com. The domain is set in this repository under Settings > Pages, and its DNS records are managed at WordPress.com. Other repositories with GitHub Pages appear under the same domain, such as dryehu.com/marketing-study-cards/.

## Preview on a computer

    npm install
    npm run dev
