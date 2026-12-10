# kolan.world/qatar

The Kölan Qatar website. It starts as an exact copy of kolan.world and can be changed on its own.

kolan.world forwards every address under `/qatar/` to this project, so these files appear at
`https://kolan.world/qatar/`. Changes here never touch the main kolan.world site.

```
qatar/index.html   all six tabs (only the active one is shown)
qatar/styles.css   brand colours and type are CSS variables at the top
qatar/script.js    tab switching, product list and product details, contact form
qatar/assets/      logo, hero artwork, banners, product photos (assets/products/)
vercel.json        sends this project's own home address to /qatar/
```

## Editing

- **Products** (names, descriptions, benefits, where to use, specs, pack sizes) are the `PRODUCTS` list at the top of `qatar/script.js`.
- **Page text** is in `qatar/index.html`.
- **Links to files must start with `/qatar/`**, e.g. `/qatar/assets/products/kitchen.webp`. A link without it would load the main kolan.world file instead.
- **Contact email** is `hello@kolan.world` (in `qatar/index.html` and `CONTACT_EMAIL` in `qatar/script.js`). Change both if Qatar has its own address.

## Publishing

Every change saved to the `main` branch of this repository goes live at https://kolan.world/qatar/
by itself, usually within a minute. No other step is needed.

To edit in the browser: open a file on GitHub, click the pencil icon, make the change, then click
**Commit changes**. To try something out without publishing it, choose "Create a new branch" when
committing; that builds a preview link instead of changing the live site (only members of the
Valyou Vercel team can open preview links).

## Preview locally

```bash
python3 -m http.server 4174
```

Then open http://localhost:4174/qatar/
