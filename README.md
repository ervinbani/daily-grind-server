# The Daily Grind - Express Server

Simple Express server serving static HTML pages for a tiny demo project.

## Project Files

- `package.json` - npm project manifest
- `server.js` - Express server with routes for `/` and `/contact`
- `public/index.html` - Homepage
- `public/contact.html` - Contact page
- `.gitignore` - Git ignore rules

## Prerequisites

- Node.js (v14+ recommended)
- npm (comes with Node)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
node server.js
```

The server listens on port `3000` by default.

## Test

Open a browser and visit:

- http://localhost:3000/ (homepage)
- http://localhost:3000/contact (contact page)

## Notes

- To change the port, edit the `PORT` value in `server.js`.
- Add a `.env` and update server.js to load it if you want configurable ports.

## License

MIT
