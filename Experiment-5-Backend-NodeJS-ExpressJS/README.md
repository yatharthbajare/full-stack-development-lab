# Experiment 5: Backend using Node.js and Express.js

A REST API for customer support tickets, with a small web page that calls it. Tickets are kept in memory.

**Technologies:** Node.js, Express.js

## Files

| File | Purpose |
|---|---|
| `server.js` | Express server and API routes |
| `public/index.html` | Web page that uses the API |

## How to run

```
npm install
npm start
```

Open http://localhost:3000

## API endpoints

| Method | Endpoint | Description | Status codes |
|---|---|---|---|
| GET | /api/tickets | List all tickets | 200 |
| POST | /api/tickets | Create a ticket: `{"customer": "...", "issue": "..."}` | 201, 400 |
| PUT | /api/tickets/:id | Update the status: `{"status": "Resolved"}` | 200, 404 |
| DELETE | /api/tickets/:id | Delete a ticket | 200, 404 |

## Output

**Website showing the seeded ticket**

![Website showing the seeded ticket](screenshots/image1.png)

**Validation error from the API**

![Validation error from the API](screenshots/image2.png)

**Ticket form filled**

![Ticket form filled](screenshots/image3.png)

**Ticket created (HTTP 201)**

![Ticket created (HTTP 201)](screenshots/image4.png)

**Ticket updated (HTTP 200)**

![Ticket updated (HTTP 200)](screenshots/image5.png)

**Ticket deleted (HTTP 200)**

![Ticket deleted (HTTP 200)](screenshots/image6.png)

**Raw JSON response of GET /api/tickets**

![Raw JSON response of GET /api/tickets](screenshots/image7.png)
