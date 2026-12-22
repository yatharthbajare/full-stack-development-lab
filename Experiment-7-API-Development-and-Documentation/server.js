const express = require("express");
const app = express();
app.use(express.json());

let posts = [
  { id: 1, author: "Asha", text: "Learning APIs!" }
];
let nextId = 2;

// GET all posts
app.get("/api/posts", (req, res) => res.json(posts));

// GET one post
app.get("/api/posts/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post);
});

// POST a new post
app.post("/api/posts", (req, res) => {
  if (!req.body.author || !req.body.text)
    return res.status(400).json({ message: "author and text are required" });
  const post = {
    id: nextId++,
    author: req.body.author,
    text: req.body.text
  };
  posts.push(post);
  res.status(201).json(post);
});

// PUT (update) a post
app.put("/api/posts/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (!req.body.text)
    return res.status(400).json({ message: "text is required" });
  post.text = req.body.text;
  res.json(post);
});

// DELETE a post
app.delete("/api/posts/:id", (req, res) => {
  const oldLength = posts.length;
  posts = posts.filter(p => p.id != req.params.id);
  if (posts.length === oldLength)
    return res.status(404).json({ message: "Post not found" });
  res.status(204).send();
});

app.listen(3000, () => console.log("API running on port 3000"));
