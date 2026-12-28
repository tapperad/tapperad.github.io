# Alexander Tapper's website

A static site for GitHub Pages, styled with [Pico CSS](https://picocss.com).

- `index.html` is the page itself: layout, navigation, about and contact.
- `_includes/` holds the content of each tab (`cms.html`, `pubs.html`, `phds.html` and so on). Edit these to update the site.
- `projects.html` is a standalone page that nothing links to.
- `assets/` holds the styles and script. `site.css` is the one to edit; its colour and fonts are at the top.
- `talks/`, `pubs/`, `lecture/` and `tpol/` hold the files that the pages link to.

Pushing to the published branch rebuilds the site.

To turn publishing on: **Settings > Pages > Build and deployment**, choose **Deploy from a branch**, then your branch and **/ (root)**.

Do not add a `.nojekyll` file: it turns off the step that fills in the tabs.

To preview locally, install [Jekyll](https://jekyllrb.com) and run `jekyll serve`.

## Adding a publication

In `_includes/pubs.html`, add an `<li>` under the right year. For a new year, copy a whole `<div class="year">` block.

The search box needs no changes. Every tab has its own address, such as `/#pubs`.
