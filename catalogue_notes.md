# Product catalogue: notes

products.json has 12 fictional products with a relative image path (images/...), so the page works offline and on
GitHub Pages. Keep the folder structure: index.html, products.json and the images/ folder side by side.

Loading the JSON
- fetch("products.json") does not work when you open index.html by double-clicking (file://). Run a small local server
  in the project folder: python -m http.server 8000, then open http://localhost:8000. VS Code's Live Server works too.

Checks
- [ ] Cards are rendered from the JSON (no product written by hand in the HTML).
- [ ] Live search by name ignores upper/lower case and leading or trailing spaces.
- [ ] Category filter and sort (price low-high, high-low, rating) work together with the search.
- [ ] "No products match" appears when nothing matches.
- [ ] Cart: item count and total; change quantity; remove; quantity can't go below 1 (remove instead).
- [ ] The cart survives a page reload (localStorage stores JSON: JSON.stringify / JSON.parse).
- [ ] Prices are whole rupees here; format them with Intl.NumberFormat("en-IN", {style: "currency", currency: "INR"}).
