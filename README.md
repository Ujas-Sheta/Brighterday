# Brighterday

A React 18 landing page with sections for investors, managers, products and performance.

## Run locally

Install Node.js with npm, then run these commands from the repository root.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). To check the page loaded, look for the header, hero banner and footer.

## Find the code

- `src/App.js` combines the header, home page and footer.
- `src/module/home/index.js` controls the order of home page sections. To move a section, change its position in the returned JSX.
- `src/shared/components/` contains the header and footer.

## Check a change

Run `npm test -- --watchAll=false` for a single test run. Run `npm run build` to generate a production build in `build/`.
