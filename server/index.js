const express = require("express");
const cors = require("cors");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8001;

//Routes
app.use(cors());
app.use(express.json());

app.get("/api/users", (req, res) => {
  return res.json(users);
});

app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  return res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server Started at PORT:${PORT}`);
});
