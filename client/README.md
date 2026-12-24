# Client

React, Vite and Tailwind CSS. Run all commands from this folder.

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local development server |
| `npm test` | Unit tests |
| `npm run lint` | Lint |
| `npm run build` | Production build |

## Editing content

| To change | Edit |
|---|---|
| Service times, address, email | `src/data/church.js` (also the address block in `index.html`) |
| Events | `src/data/events.js`. Dated events need `start` and `end` as `YYYY-MM-DD` |
| Volunteer roles and their photos | `src/data/roles.js`. List every photo in `gallery`, and landscape ones in `wide` as well (`npm test` checks this) |
| Page titles and descriptions | `src/data/pageMeta.js` |

Please resize photos to 1600px on the long side or smaller before adding them.
