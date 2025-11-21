import express from 'express';
import cors from 'cors';

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const users = [
  { id: 1, name: "Arun", exp: "5" },
  { id: 2, name: "Kabilash", exp: "8" },
  { id: 3, name: "Velmurugan", exp: "10" }
];

app.get('/api/status', (req, res) => {
  res.json({ status: "Server Running" });
});

app.get('/api/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: "User not found" });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});