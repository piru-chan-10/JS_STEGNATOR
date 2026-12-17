# STEGNATOR

A 100% client-side, plain vanilla JavaScript web application for LSB (Least Significant Bit) image steganography. No frameworks, no backend, no dependencies — everything runs directly in your browser using the HTML5 Canvas API.

## Features

- **Encode (Stegnate):** Hide any UTF-8 text message inside an image (PNG, JPG, WebP, etc.) and download the resulting lossless PNG.
- **Decode:** Extract hidden UTF-8 messages from stegnated PNG images.
- **Modern UI:** Dark glassmorphic interface with drag-and-drop, image preview, and copy-to-clipboard.
- **Zero Dependencies:** Pure HTML, CSS, and Vanilla ES Modules.

## Project Structure

```text
stegnator-webapp/
├── index.html      # Main UI
├── style.css       # Modern dark glassmorphic styling
├── app.js          # UI interactions & file handling
├── stegnator.js    # Vanilla JS Canvas LSB steganography library
├── .gitignore
└── README.md
```

## Running Locally

Because the app uses ES modules (`<script type="module">`), serve the folder with any static file server (e.g. VS Code Live Server, Python, or `npx serve`):

```bash
# Using Node
npx serve .

# Or using Python
python -m http.server 3000
```

Then open `http://localhost:3000` in your browser.

## Pushing to Git

```bash
git init
git add .
git commit -m "Initial commit: STEGNATOR vanilla JS app"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
