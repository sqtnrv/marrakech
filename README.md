# Marrakech · Café and apartments

A React and TypeScript booking prototype with separate flows for café tables and apartment stays. Both forms use React Hook Form and Zod. The optional local Express server stores records in process memory.

[Explore the interactive demo](https://sqtnrv.github.io/marrakech/)

The GitHub Pages version runs entirely in the browser. Submissions are simulated and do not create reservations. Use sample details. The interface loads some photography from external sources.

## Development

Use Node 22.12 or newer.

```sh
cd marrakech-website
npm ci --legacy-peer-deps
npm run dev
```

Open http://127.0.0.1:5000/ for the local version. Restarting the process clears local reservations. The local server is a prototype without authentication or email delivery. Keep it on loopback and use fictional data.

## Build

- `npm run build` bundles the Express server and client into `dist/`. Run `npm start` to preview.
- `npm run build:demo` generates the static preview in `../docs/`. Commit that directory alongside UI changes for GitHub Pages.

The main form logic lives in [home.tsx](marrakech-website/client/src/pages/home.tsx). See [server routes](marrakech-website/server/routes.ts) and [storage](marrakech-website/server/storage.ts) for local behavior.

## Exercise the local API

With the local server running, use a second terminal to create a fictional café reservation and read it back.

```sh
curl -fsS http://127.0.0.1:5000/api/cafe-reservations \
  -H 'Content-Type: application/json' \
  -d '{"date":"2030-04-12","time":"09:30","partySize":2}'
curl -fsS http://127.0.0.1:5000/api/cafe-reservations
```

The POST returns the saved object with an ID and creation time. GET returns the entire collection. Sending an empty object returns HTTP 400 and leaves the list unchanged. Restart the server to clear the examples.

To exercise both booking endpoints without a running server, run `node --import tsx --test tests/*.test.ts` from `marrakech-website`. Tests use a temporary loopback port and in-memory records.
