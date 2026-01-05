import express from "express";

const app = express();

// GET localhost:3000/
// GET localhost:3000/health

// Middleware = функція

app.use(express.json());

app.use((req, res, next) => {
  console.log("app.use", req.url, req.method);
  next();
});

app.get("/", (req, res) => {
  console.log("app.get(/");
  res.status(200).json({ message: "Welcome to home route" });
});

app.get("/health", (req, res) => {
  console.log("app.get(/health");
  res.status(200).json({ status: "OK!" });
});

app.get("/notes", (req, res) => {
  res.status(200).json({ message: "All notes" });
});

app.get("/notes/:noteId", (req, res) => {
  const { noteId } = req.params;
  res.status(200).json({ message: `Note with id ${noteId}` });
});

app.post("/notes", (req, res) => {
  console.log(req.body);

  const newNote = {
    id: Date.now(),
    completed: false,
    ...req.body,
  };

  res.status(201).json(newNote);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
