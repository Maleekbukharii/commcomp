# MarketPilot AI frontend

The form sends briefs to the FastAPI app in `../backend`, which returns and
saves placeholder reports. There is no AI or web research yet. The sample report
is mock data from `src/lib/mock-data.ts`.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Start the backend too (see `../backend/README.md`),
or the form and recent analyses will show a connection message.

The backend is expected at http://127.0.0.1:8000. To change that, set
`NEXT_PUBLIC_API_URL` in a `.env.local` file.

## Check it

```bash
npm run lint
npx tsc --noEmit
npm run build
```
