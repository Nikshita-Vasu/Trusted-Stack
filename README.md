# About Us Page – Figma to HTML

A responsive "About Us" page built with plain **HTML, CSS and JavaScript** (no frameworks or build tools), converted from a Figma design.

## Features

- Responsive layout: desktop (1440px design), tablet and mobile
- Sticky header with a mobile hamburger menu
- Sticky Table of Contents that highlights the section in view
- Editorial team list rendered from a JavaScript data array
- Tabs to filter team members (Editors, Staff Writers, Contributors)
- "More" button to load additional team members
- Fallback initials avatar when a photo is missing
- Quote block, contact section and footer
- Keyboard focus styles and reduced-motion support

## Project Structure

```
about-us/
├── index.html      # Page markup
├── style.css       # Styles and design tokens
├── script.js       # Team rendering, tabs, nav toggle, TOC highlight
├── README.md
└── assets/         # Put exported images here (team photos, etc.)
```

## Getting Started

No installation needed.

1. Clone the repository
   ```bash
   git clone <your-repo-url>
   cd about-us
   ```
2. Open `index.html` in your browser, or run a local server:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8000
   ```

## Adding Images

Export the team photos from Figma and place them in `assets/` using the file names listed in `script.js`, for example:

```
assets/katie-doyle.jpg
assets/mike-cetera.jpg
assets/oleg-levin.jpg
```

If an image is missing, the page shows a colored tile with the person's initials.

## Customizing

**Team members:** edit the `TEAM` array in `script.js`.

```js
{ name: 'Jane Doe', role: 'Editor', photo: 'jane-doe.jpg', group: 'editors', bio: '...' }
```

`group` can be `editors`, `writers` or `contributors`.

**Load more:** add objects to the `MORE_MEMBERS` array in `script.js`. Each click on "More" reveals three.

**Colors and fonts:** change the CSS variables at the top of `style.css`.

```css
:root {
  --blue-700: #2248d0;
  --blue-600: #4759b2;
  --text: #333333;
}
```

## Design Notes

- Source: Figma file "About US" frame
- Fonts: DM Sans, Inter, Georgia, and Figtree as a fallback for Euclid Circular B. To use Euclid Circular B, add an `@font-face` rule in `style.css`.
- Hero illustration, logos and footer badge are placeholders. Replace them with the exported Figma assets.

## Browser Support

Latest versions of Chrome, Firefox, Safari and Edge.

## Tech Stack

HTML5 · CSS3 (Grid, Flexbox, custom properties) · Vanilla JavaScript (ES6+)

## Author

[Your Name] – [GitHub profile link]
