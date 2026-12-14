# Spill the Chai

The website for Spill the Chai, a roaming chai and chakna cart in Chicago.

## Editing the site

Open **`content.js`**. It holds everything that changes week to week:

- `today`: where the cart is today (place, hours, address)
- `thisWeek`: the weekly schedule
- `drinks` and `chakna`: menu items, with ingredients, allergens and swaps
- `about`, `instagram`, `name`, `tagline`

Keep the quotes and commas as they are. If the file gets broken, the page still loads and shows a small note saying something needs fixing.

You don't need to touch `index.html`, `style.css` or `app.js`.

## Hosting

It's a static site with no build step. Vercel serves the folder as it is, and each push to `main` redeploys it.

## Before going public

- Get the hero illustration (`photos/hero.webp`) cleared with its artist, or replace it.
- Confirm every ingredient and allergen with Bhavi.
