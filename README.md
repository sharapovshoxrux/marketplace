# React Marketplace

A simple e-commerce demo built with **Create React App**.  
Loads mock product data on first run.  
Features search, category filter, price filter, sorting, and a cart with localStorage.

## Live Demo
[https://sharapovshoxrux.github.io/marketplace/](https://sharapovshoxrux.github.io/marketplace/)

---

## Features
- Clean light design
- Product grid with images and ratings
- Search, sort, and price range filters
- Slide-in cart with add / remove / clear
- Mock data only, no backend required

---

## Folder Structure
marketplace/
src/
components/
ProductCard.jsx
ProductGrid.jsx
Filters.jsx
CartDrawer.jsx
data/
mock.js
App.js
index.js
index.css
public/
package.json


---

## Local Development

Clone the repo and start the dev server:
```bash
git clone https://github.com/sharapovshoxrux/marketplace.git
cd marketplace
npm install
npm start
Open http://localhost:3000 in your browser.

Deployment to GitHub Pages
The site is served from the gh-pages branch.
Make code changes and commit:
git add .
git commit -m "update feature"
git push
Deploy the new build:
npm run deploy
This rebuilds the app and updates
https://sharapovshoxrux.github.io/marketplace/.
Customization
Edit src/data/mock.js to add or change products.
Adjust styles in src/index.css to match your branding.
Add new components inside src/components.
License
MIT

---

Save this as **README.md** in the root of your repository and commit:
```bash
git add README.md
git commit -m "add project readme"
git push
