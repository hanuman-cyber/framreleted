# Farm Crop and Sales Tracker
A MERN app that helps a small farmer record crops, expenses and sales, and see the profit or loss for each crop.

## Features
- Add, edit and delete crops (name, season, area, sowing and harvest dates, status)
- Record expenses (seeds, fertiliser, labour, water, other) and sales (kg, price per kg, buyer) per crop
- Profit or loss per crop and for the crops currently shown
- Filter by season (Kharif, Rabi, Zaid) and status (Growing, Harvested, Sold)
- Validation on frontend and backend (positive amounts, harvest date after sowing date)

## Technologies
MongoDB, Express.js, React (Vite), Node.js, Mongoose

## Architecture
React client → `/api` (Vite proxy) → Express routes → Mongoose model → MongoDB.
Expenses and sales are stored inside each crop document. Totals and profit are calculated by the model (virtual fields), so they are never out of date.

## API
| Method | Path | Purpose |
|---|---|---|
| GET | /api/crops?season=&status= | List crops |
| POST | /api/crops | Add a crop |
| PUT | /api/crops/:id | Update a crop |
| DELETE | /api/crops/:id | Delete a crop |
| POST | /api/crops/:id/expenses | Add an expense |
| DELETE | /api/crops/:id/expenses/:itemId | Remove an expense |
| POST | /api/crops/:id/sales | Add a sale |
| DELETE | /api/crops/:id/sales/:itemId | Remove a sale |

## Setup
Requires Node.js 20.6+ and MongoDB (local or Atlas).

    cd server
    npm install
    copy .env.example .env    (use cp on Mac/Linux, then set MONGO_URI if needed)
    npm start

In a second terminal:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Testing
With the server running: `cd server && npm test`

## Known limitations
- No login, so all users share one list
- No pagination
- The tests use the same database as the app and delete only the crop they create
- Amounts are in rupees only

## Screenshots
_Add your screenshots here._

## AI development experience
The initial code was generated with Claude (Anthropic).
_Add 3–5 tasks you actually did with Code0: how it helped, what you verified, and the outcome._
