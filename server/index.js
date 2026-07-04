const express = require("express");
const cors = require("cors");
const users = require("./MOCK_DATA.json");
const fs = require("fs");
const mongoose = require("mongoose");
const { type } = require("os");

const app = express();
const PORT = 8001;

//DB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/User-Simulation")
  .then(() => {
    return console.log("MongoDB Connected!");
  })
  .catch((err) => {
    console.log(err);
  });

//User Schema
const userSchema = new mongoose.Schema(
  {
    firstName: { type: String },
    lastName: { type: String },
    email: {
      type: String,
      unique: true,
    },
    jobTitle: {
      type: String,
    },
    gender: { type: String },
    userId: { type: Number },
  },
  {
    timestamps: true,
  },
);

//Model
const User = mongoose.model("user", userSchema);

//Routes
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/api/users", async (req, res) => {
  const allDbUsers = await User.find({});
  return res.json(allDbUsers);
});

app.get("/api/users/:id", async (req, res) => {
  const user = await User.findOne({ userId: Number(req.params.id) });
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json(user);
});

app.delete("/api/users/:id", async (req, res) => {
  const user = await User.findOneAndDelete({ userId: Number(req.params.id) });
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json({ message: "User deleted" });
});

app.post("/api/users", async (req, res) => {
  const body = req.body;

  if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.gender ||
    !body.job_title ||
    !body.email
  ) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  const lastUser = await User.findOne().sort({ _id: -1 });
  console.log(lastUser.userId);
  return res.json({ userId: lastUser.userId });
  //   const result = await User.create({
  //     firstName: body.first_name,
  //     lastName: body.last_name,
  //     email: body.email,
  //     gender: body.gender,
  //     jobTitle: body.job_title,
  //     id:userId,
  //   });

  //   users.push({ id: userId, ...body });
  //   fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), () => {
  //     res.json({ status: "Success! User Added", id: users.length });
  //   });
});

app.listen(PORT, () => {
  console.log(`Server Started at PORT:${PORT}`);
});
