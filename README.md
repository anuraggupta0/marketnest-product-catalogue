Live demo: https://anuraggupta0.github.io/marketnest-product-catalogue/

# MarketNest — Product Catalogue

A responsive, JSON-powered shopping catalogue built for VirtualWorks Web Development Task 4.

## Features
- 12 fictional products loaded dynamically from `products.json`
- Local product images stored in the `images/` folder
- Live, case-insensitive product-name search
- Category filtering and sorting by price (low to high, high to low) or rating
- Combined search, category filter and sorting
- Clear empty state when no products match
- Shopping cart with item count, quantity controls, remove action and live subtotal
- Cart saved in `localStorage` and restored after a page refresh
- INR price formatting and responsive desktop/mobile layout

## Run locally
The catalogue loads `products.json` with `fetch()`, so run it through a local server rather than opening `index.html` directly.

1. Open the project folder in Visual Studio Code.
2. Open the terminal in that folder.
3. Run `python -m http.server 8000`.
4. Visit http://localhost:8000.

VS Code Live Server also works.

## Project structure
```
marketnest-product-catalogue/
├── index.html
├── style.css
├── script.js
├── products.json
└── images/
    └── 12 local PNG product images
```

## Manual test checklist
- [ ] Search by part of a product name, including mixed uppercase/lowercase and extra spaces.
- [ ] Combine a search term with a category filter and each sort option.
- [ ] Search for a term with no results and confirm the empty-state message appears.
- [ ] Add products, increase/decrease quantities, and remove products.
- [ ] Confirm the item count and subtotal update correctly.
- [ ] Refresh the page and confirm the cart is restored.
- [ ] Check the catalogue and cart on a narrow phone screen.

Checkout is a demonstration only; no payment processing is connected.
