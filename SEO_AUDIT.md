# Search, SEO and device audit (27 Dec 2026)
| Problem | Root cause (likely where noted) | Fix and files | Test result | Remaining |
|---|---|---|---|---|
| Not found on Google | Likely: new site, no inbound links, not submitted to Search Console | Manual Search Console step | Indexing NOT verified | Owner must verify and request indexing |
| Little text without JavaScript | Content was built only by ui.js | Static text, title, canonical, JSON-LD (index.html) | Present in source | Hash pages are not indexed separately |
| robots.txt has limited effect | Crawlers read it only at the host root, not in /MathLab-AI-Web/ | None needed: nothing is blocked | Not applicable | Submit sitemap.xml in Search Console |
| Search box weak | Matched tool names only, on selection | Live results with topic keywords (ui.js) | matrix, INTEG, no-result, empty, Enter: passed in Chromium | Searches tools, not page text |
| Design looked unchanged | Previous update did not restyle the site | New hero and tool cards (ui.js, style.css) | Screenshots, 5 screen sizes: no horizontal overflow, no page errors, menu and reload work | Firefox, Edge, Safari and real phones not tested; AI and login not tested in this run |

Later update: home page text is also present in static HTML; live indexing is still unverified.
