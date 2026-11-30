# Laundry Wala Services

A small laundry-service landing page served by a Node.js HTTP server. The home page includes navigation, a service introduction, a booking button, and illustrative images. The server also provides simple About, Contact, and User pages.

## Requirements

- Node.js and npm

## Install and run

From this project folder, install the dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser. The server listens on port `3000`; if that port is already in use, stop the other process or change `PORT` in `server.js`.

## Routes

| Path | Page |
| --- | --- |
| `/` or `/home` | Laundry Wala home page |
| `/about` | About page |
| `/contact` | Contact page |
| `/user` | User dashboard placeholder |

Unknown paths receive a simple fallback message with a link back to `/`. This is a link for the visitor to follow, not an automatic redirect. Currently, the fallback does not set an HTTP 404 status, and paths with trailing slashes or query strings may not match the listed routes. The home-page images are hosted externally and may not load without internet access.

## Technologies

- Node.js built-in `http` module
- HTML and embedded CSS
- Nodemon for development restarts