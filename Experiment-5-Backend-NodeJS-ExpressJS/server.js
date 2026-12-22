const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let tickets = [
  { id: 1, customer: "Asha", issue: "Login problem", status: "Open" }
];

app.get("/api/tickets", (req, res) => {
  res.json(tickets);
});

app.post("/api/tickets", (req, res) => {
  const { customer, issue } = req.body;
  if (!customer || !issue) {
    return res.status(400).json({ message: "customer and issue are required" });
  }
  const ticket = {
    id: tickets.length ? tickets[tickets.length - 1].id + 1 : 1,
    customer,
    issue,
    status: "Open"
  };
  tickets.push(ticket);
  res.status(201).json(ticket);
});

app.put("/api/tickets/:id", (req, res) => {
  const ticket = tickets.find(t => t.id == req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });
  ticket.status = req.body.status || ticket.status;
  res.json(ticket);
});

app.delete("/api/tickets/:id", (req, res) => {
  const exists = tickets.some(t => t.id == req.params.id);
  if (!exists) return res.status(404).json({ message: "Ticket not found" });
  tickets = tickets.filter(t => t.id != req.params.id);
  res.json({ message: "Ticket deleted" });
});

// basic error handling
app.use((err, req, res, next) => {
  res.status(400).json({ message: "Invalid request: " + err.message });
});

app.listen(3000, () => console.log("Server running on port 3000"));
