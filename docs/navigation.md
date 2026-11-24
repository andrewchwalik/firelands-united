# Firelands United blog navigation

The navigation links in `home/index.html` (`header.navbar nav#nav-links`)
are the source for the main menu on every blog article. Edit the home menu
when changing the blog menu; do not edit each article. On each article load,
`script.js` fetches `/home/` and synchronizes its menu links. It waits for
an open or focused menu before replacing any links. If the fetch fails, the
article's existing static navigation stays available.

The Markdown blog generator uses `_templates/blog-post.html`. Its fallback
menu has the same `data-use-site-navigation` marker as the current articles,
so future generated posts also follow home menu edits. Check a desktop dropdown
and the mobile hamburger on both a current and a newly generated article
whenever the menu structure changes.
