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


| Path           | Page                       |
| ---------------- | ---------------------------- |
| `/` or `/home` | Laundry Wala home page     |
| `/about`       | About page                 |
| `/contact`     | Contact page               |
| `/user`        | User dashboard placeholder |

Unknown paths receive `public/404.html` with an HTTP `404` status code and a link back to `/`. Valid routes return HTTP `200`, and trailing slashes or query strings are handled cleanly. Static HTML and CSS files are served asynchronously using Node's `fs` module. The home-page images are hosted externally and may not load without internet access.

## Project Structure

- `server.js` - Node.js HTTP server with async `fs.readFile` asset serving
- `public/index.html` - Home page
- `public/about.html` - About page
- `public/contact.html` - Contact page
- `public/user.html` - User dashboard page
- `public/404.html` - 404 Not Found page
- `public/styles.css` - Shared stylesheet

## Technologies

- Node.js built-in `http`, `fs`, and `path` modules
- Separate HTML files and external CSS (`public/styles.css`)
- Nodemon for development restarts

 *GITHUB* : [github.com/Ganeshkaithoju/MERN-Stack.git](https://github.com/Ganeshkaithoju/MERN-Stack/Kaithoju-Ganesh-Ass-6.git)


If link doesnt works use this link [github](https://github.com/Ganeshkaithoju/MERN-Stack.git) and redirect to Kaithoju-Ganesh-Ass-6
