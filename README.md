# College Newcomers Guide

A student-oriented university information page created as a college project. It brings together introductory media, practical video guides, and contact links for student organizations.

## Features

- University and student-association introduction
- Embedded Aparat tutorial videos
- Previous/next tutorial navigation with wrap-around behavior
- Unit tests for carousel boundary navigation
- Contact modal for student organizations
- Telegram and Instagram links
- Responsive layout styled with Tailwind CSS
- Keyboard-accessible modal and interactive controls

## Tech Stack

- HTML
- Tailwind CSS 3
- Vanilla JavaScript
- Embedded Aparat videos

## Getting Started

Requirements: Node.js and npm.

Install the Tailwind CSS development dependency:

```bash
npm install
```

Build the stylesheet:

```bash
npm run build
```

For automatic rebuilding during development:

```bash
npm run watch:css
```

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/src/index.html`.

## Project Structure

```text
college-project-new-comers/
├── assets/
│   └── pics/
├── dist/
│   └── output.css
├── src/
│   ├── animations.css
│   ├── app.js
│   ├── index.html
│   └── input.css
├── package.json
└── tailwind.config.js
```

## Notes

The video player content is hosted by Aparat and requires an internet connection. This project is a static front-end guide; it does not include a backend, student login, or content-management system.

## Continuous Integration

GitHub Actions installs the locked dependencies, builds the Tailwind stylesheet, and checks the application JavaScript syntax on pull requests and pushes to `main`. Embedded video playback and touch behavior still need browser verification.

## Continuous Integration

GitHub Actions runs JavaScript module syntax checks, the carousel navigation unit tests, and the Tailwind production build on pull requests and pushes to `main`. Embedded video playback and modal behavior still require browser verification.
