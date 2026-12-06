# Tessel Smart Gallery website

Landing page, privacy policy and terms for Tessel Smart Gallery. Plain static HTML and CSS with two small scripts, no build step. Same setup as the Kitna site, so it can be hosted on GitHub Pages.

Live URL once deployed: https://tessel.datronapps.com/ (in `CNAME`).

| Path | What it is |
| --- | --- |
| `index.html` | Landing page |
| `privacy.html` | Privacy policy (use as the Play Store privacy URL) |
| `terms.html` | Terms of use |
| `404.html` | Not found page for GitHub Pages |
| `styles.css` | Design system: the app's cyanotype colors and fonts (Brygada 1918, Hanken Grotesk) |
| `scenes.js` | Drawn "photos" (from `store/graphics/src/scenes.js`) and drawn faces. No real photos or people anywhere on the site. |
| `demos.js`, `demos.css` | The hero search wall (type to try it) and three live app recreations: People, words in photos, cleanup. Each loops, pauses off screen or on Pause, and shows its end state for reduced motion. |
| `assets/` | Icon (from `branding/`) and the share image (`store/graphics/banner-1200x630.png`) |

## Preview

From the repo root: `python -m http.server 8792 --directory website`, then open http://127.0.0.1:8792/.

## Before launch

- The privacy policy describes exactly what `lib/core/analytics.dart` sends through Google Analytics for Firebase. Change both together.
- In the Firebase console, set Google Analytics data retention to 14 months and leave Google signals off, as the policy says.
- Play links use `com.datron.tessel` and 404 until the listing is public.
- Support address is `support@datronapps.com`, the same as Kitna.
- House style: no em dashes or en dashes anywhere.
