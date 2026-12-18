# Food-Recipe

A polished, responsive food recipe website where visitors can browse recipes, filter by category, search ingredients, save favorites, register or login, submit their own recipes, and rate recipes.

Accounts, submissions, saved recipes, and ratings are stored in the current browser using `localStorage`. This static demo does not provide server-side authentication.

## Mongolian recipes

The catalog includes popular Mongolian dishes such as buuz, khuushuur, tsuivan, banshtai tsai, khuurga, and boodog.

## Run locally

From the project directory, start a local server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Recipe animations

Open any recipe and select **Хийх дараалал** to view an animated cooking sequence based on that recipe's preparation steps. The sequence advances automatically every five seconds and loops after the last step; previous/next, pause/resume, and replay controls are also available. The creamy pasta recipe uses a dedicated illustrated scene; every other and newly submitted recipe uses a generated step-by-step animation. The animations use CSS and SVG and work without a backend or external animation service on GitHub Pages.
