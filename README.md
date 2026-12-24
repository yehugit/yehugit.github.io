# Ye Hu's website

Source for the academic website of Ye Hu, built with [Astro](https://astro.build). Every change pushed to `main` is published automatically by GitHub Pages.

## Where things are

| To change | Edit |
|---|---|
| Papers, abstracts, one-line findings | `src/data/papers.json` |
| Honors, working papers, profile links, playlists | `src/data/site.js` |
| Marketing Analytics lecture videos | `src/data/lectures.js` |
| Page text | the matching file in `src/pages/` |
| Colors and type | `src/styles/global.css` |
| Posters | `public/posters/` (1024 x 1536) and `public/posters/small/` (600 x 900), named after the paper's `slug` |

## Going live at dryehu.com

In `src/data/site.js`, set `url` to `https://dryehu.com` and `draft` to `false`. While `draft` is true, the pages ask search engines not to list them.

## Preview on a computer

    npm install
    npm run dev
