const express = require("express");
const cors = require("cors");
const users = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();
const PORT = 8001;

//Routes
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/api/users", (req, res) => {
  return res.json(users);
});

app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json(user);
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const userExist = users.find((user) => {
    if (user.id === id) {
      return true;
    }
  });

  if (!userExist) {
    throw new Error({ status: "User not found" });
  }

  const newUsers = users.filter((user) => user.id !== id);
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(newUsers), () => {
    res.json({ status: "Success! User Deleted" });
  });
  console.log(newUsers);
});

app.post("/api/users", (req, res) => {
  const body = req.body;
  const userId = users.at(-1).id + 1;
  users.push({ id: userId, ...body });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), () => {
    res.json({ status: "Success! User Added", id: users.length });
  });
});

app.listen(PORT, () => {
  console.log(`Server Started at PORT:${PORT}`);
});
