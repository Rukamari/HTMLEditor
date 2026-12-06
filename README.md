# HTMLEditor

A browser-only, drag-and-drop HTML editor for building and prototyping web layouts. Drop elements onto a canvas, edit the generated HTML, CSS, and JavaScript, and watch the result update live in an iframe preview. Everything runs client-side, and the app can be installed as a PWA for offline use.

**[Live Demo](https://rukamari.github.io/HTMLEditor/)**

## Features

- **Drag-and-drop canvas** - add divs, text, images, buttons, form controls, flexbox/grid containers, and cards.
- **Live preview** - see changes instantly in a sandboxed iframe.
- **Code editors** - edit HTML, CSS, and JavaScript with syntax highlighting (Highlight.js).
- **Properties panel** - adjust position, size, colors, font size, border, and content.
- **Snapping and guides** - align elements precisely with snap lines.
- **Undo/redo** - navigate a 50-step history of canvas and code changes.
- **Save and load** - persist projects in `localStorage`, with a 30-second autosave.
- **Export** - download a standalone `index.html` plus optional `styles.css` and `script.js`.
- **Dark mode** - light and dark themes, remembered between sessions.
- **Keyboard shortcuts** - common actions plus fine-tuning with the arrow keys.
- **Responsive layout** - adapts to smaller screens.
- **Installable PWA** - offline support and automatic updates via Vite PWA.

## Screenshots

| Light Theme                                                                                                                             | Dark Theme                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| <img width="1280" alt="HTMLEditor light theme" src="https://github.com/user-attachments/assets/206b0c2e-705d-4ea1-89c0-02c6568a7744" /> | <img width="1280" alt="HTMLEditor dark theme" src="https://github.com/user-attachments/assets/bbf73206-83ca-45bd-b221-6b0f9ce20aa0" /> |
<img width="1280" alt="HTMLEditor canvas" src="https://github.com/user-attachments/assets/09ba795b-fad9-4e20-a06a-89a8568eeb56" />

## Tech stack

- **Vanilla HTML, CSS, and JavaScript** (ES modules) - no UI framework.
- **[Vite](https://vite.dev/)** for the dev server and production build.
- **[vite-plugin-pwa](https://vite-pwa-org.netlify.app/)** for offline caching and auto-updates.
- **[Interact.js](https://interactjs.io/)** for dragging, resizing, and snapping.
- **[Highlight.js](https://highlightjs.org/)** for code syntax highlighting.
- **[ESLint](https://eslint.org/)** and **[Prettier](https://prettier.io/)** for linting and formatting.

All runtime dependencies are installed from npm and bundled by Vite - there are no CDN references. The app is fully self-contained after a build and works offline via the service worker.

## Project structure

```text
HTMLEditor/
├── .github/workflows/        # GitHub Actions (Pages deploy + beta build)
├── Build/                    # The application (Vite project)
│   ├── index.html            # UI shell and all markup
│   ├── src/                  # Application source (ES modules)
│   │   ├── main.js           # Entry point
│   │   ├── app.js            # Event wiring and bootstrap
│   │   ├── state.js          # Shared application state
│   │   ├── dom.js            # Cached DOM references
│   │   ├── utils.js          # Debounce, toast, color, download helpers
│   │   ├── elements.js       # Create/select/delete elements and resize handles
│   │   ├── properties.js     # Properties panel
│   │   ├── history.js        # Undo/redo, save/load
│   │   ├── preview.js        # Live preview and project export
│   │   ├── snapping.js       # Snap calculations and guide lines
│   │   ├── interaction.js    # Interact.js drag/resize setup
│   │   ├── shortcuts.js      # Keyboard shortcuts
│   │   ├── theme.js          # Light/dark mode
│   │   └── highlight.js      # Syntax highlighting wrapper
│   ├── styles/styles.css     # All styling and themes
│   ├── public/               # Static assets copied as-is
│   ├── vite.config.mjs       # Vite + PWA configuration
│   ├── eslint.config.mjs     # ESLint flat config
│   ├── prettier.config.mjs   # Prettier config
│   └── package.json
├── README.md
└── LICENSE
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer
- npm (bundled with Node.js)

### Run locally

```bash
cd Build
npm install
npm run dev
```

Vite prints the local URL (usually `http://localhost:5173`) and reloads on changes.

### Build for production

```bash
cd Build
npm run build
```

The production bundle is written to `Build/dist`. To serve it locally:

```bash
npm run preview
```

### Use the hosted version

Open the **[Live Demo](https://rukamari.github.io/HTMLEditor/)** and start dragging elements onto the canvas.

## Usage

1. **Add elements** - click an element button in the tools panel to place it on the canvas at `(50px, 50px)`.
2. **Position and resize** - drag elements to move them (snapping is on by default); drag a resize handle or use the properties panel to resize.
3. **Edit code** - switch between the HTML, CSS, and JavaScript tabs. Changes appear in the preview as you type.
4. **Manage projects**:
   - **Save** - store the project in `localStorage`.
   - **Load** - restore the saved project.
   - **Export** - download `index.html`, plus `styles.css` and `script.js` when those editors contain code.
   - **Delete** - remove the selected element.
5. **Toggle features** - use the toolbar buttons or shortcuts for dark mode, the properties panel, and the shortcuts modal.

## Keyboard shortcuts

| Shortcut                | Action                                          |
| ----------------------- | ----------------------------------------------- |
| `Ctrl/Cmd + Z`          | Undo                                            |
| `Ctrl/Cmd + Shift + Z`  | Redo                                            |
| `Ctrl/Cmd + Y`          | Redo                                            |
| `Delete`                | Delete the selected element                     |
| `Ctrl/Cmd + S`          | Save project                                    |
| `Ctrl/Cmd + E`          | Export project                                  |
| `Ctrl/Cmd + D`          | Toggle dark mode                                |
| `Ctrl/Cmd + P`          | Toggle the properties panel                     |
| `Ctrl/Cmd + Arrow Keys` | Fine-tune the selected element's position (1px) |
| `Shift + Arrow Keys`    | Resize the selected element (1px)               |
| `?` or `/`              | Show the shortcuts panel                        |

Shortcuts are ignored while typing in an input, textarea, or code editor.

## Available scripts

Run these from the `Build/` directory.

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the Vite dev server                |
| `npm run build`        | Build the production bundle into `dist/` |
| `npm run preview`      | Serve the production build locally       |
| `npm run lint`         | Lint JavaScript with ESLint              |
| `npm run lint:fix`     | Lint and auto-fix what ESLint can        |
| `npm run format`       | Format files with Prettier               |
| `npm run format:check` | Check formatting without writing changes |

## Deployment

GitHub Actions handles deployment:

- **`.github/workflows/static.yml`** builds the app and deploys `Build/dist` to GitHub Pages on every push to `main` or `v1.1.0`.
- **`.github/workflows/send-beta-build.yml`** packages the build and dispatches it to the beta repository on pushes to `v1.1.0`.

## Browser support

Latest versions of Chrome, Firefox, Edge, and Safari. Responsive layouts target mobile devices as well, though drag-and-drop editing is best on a larger screen.

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/my-feature`).
3. Make your changes and run `npm run lint` and `npm run format:check` from `Build/`.
4. Commit, push, and open a pull request.

Please describe your changes clearly and keep the existing style and structure.

## Issues

Found a bug or have a feature request? Open an [issue](https://github.com/Rukamari/HTMLEditor/issues) with a clear description, reproduction steps, and screenshots or error messages where relevant.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Acknowledgements

- Built by [NellowTCS](https://github.com/NellowTCS)
- Powered by [Interact.js](https://interactjs.io/) and [Highlight.js](https://highlightjs.org/)
- Inspired by modern website builders.
