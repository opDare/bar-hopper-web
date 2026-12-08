# Bar Hopper

A page of **facts** about bars in Central, Hong Kong. No reviews, no ratings, no ads —
just the information you need to decide where to go next.

Built as a static site: plain HTML, CSS and JavaScript. No build step, no dependencies.

---

## Run it

Open `index.html` in a browser. That's it.

If you want auto-reload while editing, install the **Live Server** extension in VS Code and
click *Go Live*.

## Pages

| File | What it does |
|---|---|
| `index.html` | Home: icon + name, centred search bar, reference pictures, bar cards |
| `barDetails.html?id=N` | One bar: address, spend, minimum charge, hours, theme, map link |
| `constants.js` | **All bar data lives here** — this is the file you edit most |
| `style.css` | All styling |
| `index.js` | Search + rendering the cards |
| `barDetails.js` | Rendering a single bar |

## Add or edit a bar

Open `constants.js` and edit the `BARS` array. Each bar is one object:

```js
{
    id: 5,                                   // must be unique
    name: "Bar name",
    theme: "Cocktail lounge",
    district: "Central",
    address: "1/F, 12 Example Street, Central",
    mapLink: "https://maps.google.com/?q=...",
    mapImg: "medias/maps/bar-name.webp",
    avgSpend: 200,
    minimumCharge: 150,
    openingHours: "Daily 18:00 – late",
    phone: "+852 1234 5678",                 // "" if unknown
    url: "https://instagram.com/...",        // "" if unknown
    img: "medias/bars/bar-name.webp",
    desc: "One or two factual sentences."
}
```

Empty strings render as `—` on the details page, so nothing breaks.

## Replace the pictures

Every image is just an `<img>` with a path — swap the file, keep the name:

- Bar photos → `medias/bars/`
- Map screenshots → `medias/maps/`
- Hero / gallery photos → `index.html`, the `.gallery-grid` section

`medias/map-placeholder.webp` is a stand-in you can replace with a real screenshot of the
Google Maps pin. The Unsplash links in `constants.js` are placeholders too — replace them
with your own photos once you have permission from the bars.

## Deploy on GitHub Pages

1. Push this folder to a GitHub repo.
2. Repo → **Settings → Pages** → *Build and deployment* → **Deploy from a branch**.
3. Branch `main`, folder `/ (root)` → **Save**.
4. Your site appears at `https://<user>.github.io/<repo>/` in a minute or two.

## Contents

```
index.html        home page
barDetails.html   detail page shell
style.css         all styling
constants.js      bar data  ← edit this
index.js          search + cards
barDetails.js     single bar rendering
medias/           images
```
