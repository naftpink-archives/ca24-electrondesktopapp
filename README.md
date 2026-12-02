# Casino Aneta24 — Desktop App

Electron wrapper that opens the Casino Aneta24 web client in a native window for
Windows and Linux.

The window runs remote web content, so it is locked down: Node.js integration is
off, context isolation and the sandbox are on, developer tools and the menu are
removed in packaged builds, and links to other sites open in your browser.

## Development

```bash
pnpm install
pnpm start        # opens http://127.0.0.1:3000 (run the front-end dev server first)
```

Point it elsewhere with `ELECTRON_START_URL`. Packaged builds load
`https://aneta24.cloud`.

## Building

```bash
pnpm buildwin     # Windows x64 (msi, 7z)
pnpm buildlinux   # Linux x64 (AppImage)
```
