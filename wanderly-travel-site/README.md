# Wanderly Travel Co. — Travel Agency Website

A responsive multi-page travel agency website built with semantic HTML, modern CSS and a small amount of vanilla JavaScript. The project is designed as a front-end portfolio demonstration.

## Pages

- `index.html` — homepage, featured destinations and travel experiences
- `destinations.html` — destination cards with category filters
- `services.html` — sample tour packages and FAQs
- `about.html` — company story, values and planning process
- `gallery.html` — responsive photo gallery with an image viewer
- `contact.html` — contact information and trip enquiry form layout

## Features

- Responsive layout for desktop, tablet and mobile
- Mobile navigation menu
- Destination category filtering
- Gallery lightbox using the native HTML dialog element
- Accessible labels, keyboard-friendly controls and skip link
- FAQ accordions using native `<details>` and `<summary>`
- Booking enquiry form with browser validation and date minimum
- Shared CSS and JavaScript files; no framework or build process required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. Internet access is required for Google Fonts and the remote Unsplash photographs.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `wanderly-travel-website`.
2. Upload the contents of this folder to the repository root (the `index.html` file must be at the root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages settings.

## Important before public launch

This repository is a front-end demonstration, not a live travel booking platform.

- Replace the sample company email, phone number and address with verified contact details.
- The enquiry form currently validates in the browser and displays a demo confirmation only. It does **not** email, store or transmit submissions. Connect a secure form provider or your own backend before using it for real customers.
- Package descriptions and durations are illustrative. Confirm all prices, inclusions, availability, travel advice and entry requirements before publishing them as offers.
- Photographs are loaded from Unsplash image URLs, so the browser needs an internet connection. Review the relevant image licence/terms and attribution requirements before commercial use. You can replace the URLs with locally licensed images in `assets/`.
- The brand, team and contact details are sample portfolio content. Do not present fictional details as a real operating travel agency.

## Built with

HTML5 · CSS3 · Vanilla JavaScript · Google Fonts · Unsplash image URLs

## Author

Add your name, GitHub profile and portfolio links here before publishing.
