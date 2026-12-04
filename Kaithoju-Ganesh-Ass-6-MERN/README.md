# useFetch Photo Gallery

A responsive React photo gallery that demonstrates a reusable custom hook for fetching and managing API data. The application retrieves 120 photo records from JSONPlaceholder, displays loading and error states, and renders the photos in a responsive card grid.

## Links

- **Live application:** [React Custom Hooks](https://kaithoju-ganesh-ass-6.vercel.app/)
- **GitHub repository:** [Kaithoju-Ganesh-Ass-6-MERN](https://github.com/Ganeshkaithoju/MERN-Stack/tree/main/Kaithoju-Ganesh-Ass-6-MERN)

## Features

- Reusable `useFetch(url)` custom React hook
- Fetches photo data from JSONPlaceholder
- Loading state while API data is being retrieved
- Error state for failed or unsuccessful requests
- Responsive CSS Grid layout
- Lazy-loaded images for improved page performance
- Truncated photo titles with full titles available on hover
- Abort handling when the component unmounts or the URL changes

## Technologies

- React 18
- React DOM
- Vite 5
- JavaScript (ES Modules)
- CSS Grid
- Fetch API
- JSONPlaceholder Photos API

## Requirements

- Node.js
- npm

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Ganeshkaithoju/MERN-Stack.git
```

2. Open the project directory:

```bash
cd MERN-Stack/Kaithoju-Ganesh-Ass-6-MERN
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Locally previews the production build |

## How It Works

`App.jsx` calls the custom `useFetch` hook with the JSONPlaceholder photos endpoint:

```text
https://jsonplaceholder.typicode.com/photos?_limit=120
```

The hook returns:

```javascript
const { data, loading, error } = useFetch(url);
```

- `data` contains the fetched photo records
- `loading` indicates whether a request is in progress
- `error` contains an error object when a request fails

The hook also uses `AbortController` to cancel pending requests when the component unmounts or the requested URL changes.

## Project Structure

```text
Kaithoju-Ganesh-Ass-6-MERN/
├── index.html
├── package.json
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    └── hooks/
        └── useFetch.js
```

## API

This project uses JSONPlaceholder's public photos endpoint:

```text
https://jsonplaceholder.typicode.com/photos?_limit=120
```

No API key or additional backend configuration is required.

## Build for Production

Create an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

## Deploy to Vercel

Import the GitHub repository into Vercel and set the project root directory to `Kaithoju-Ganesh-Ass-6-MERN`. Use the following build settings:

```text
Build command: npm run build
Output directory: dist
```

Vercel automatically deploys the latest changes after they are pushed to the configured GitHub branch.
