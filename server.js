const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let notes = [];

// Get all notes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// Add a note
app.post("/api/notes", (req, res) => {
  const note = {
    id: Date.now(),
    text: req.body.text
  };
  notes.push(note);
  res.json(note);
});

// Delete a note
app.delete("/api/notes/:id", (req, res) => {
  notes = notes.filter(n => n.id != req.params.id);
  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});