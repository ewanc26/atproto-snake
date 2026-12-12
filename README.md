<p align="center">
  <img src="docs/logo.svg" alt="Snake for AT Protocol" width="160">
</p>

# Snake for AT Protocol

Snake game built with SvelteKit, auth via AT Protocol.

> Independent project; see the [trademark notice](TRADEMARKS.md).

> Also available on [Tangled](https://tangled.org/ewancroft.uk/atproto-snake)

## Features

- Log in with your AT Protocol handle (e.g., `ewancroft.uk`)
- High scores saved to the AT Protocol
- Arrow keys on desktop, swipe on mobile

## Getting started

```bash
git clone https://github.com/ewanc26/atproto-snake.git
cd atproto-snake
npm install
npm run dev
```

### Build

```bash
npm run build
```

## How to play

1. Log in with your AT Protocol handle, app password, and optional PDS URL
2. Arrow keys to steer the snake
3. Eat the food (green squares), grow longer, don't hit walls or yourself
4. Score auto-submits if it's greater than zero

## Project layout

- `src/lib/auth/` — AT Protocol auth
- `src/lib/snake/` — Game logic
- `src/routes/` — Login and game pages
- `src/lib/components/` — Reusable components
- `static/client-metadata.json` — OAuth client metadata

## Support

If you find this project useful, consider supporting its development:

[![Ko-fi](https://img.shields.io/badge/Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/ewancroft)
[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-30363D?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sponsors/ewanc26)
[![Liberapay](https://img.shields.io/badge/Liberapay-A60000?style=for-the-badge&logo=liberapay&logoColor=white)](https://liberapay.com/ewanc26/)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and the checks required before opening a pull request.

## Licence

MIT

Copyright (C) 2025-2026 Ewan Croft (ewanc26).
