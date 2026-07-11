const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { type } = require("os");

const { connectMongoDB } = require("./connection");
const userRouter = require("./routes/user");
const authRouter = require("./routes/auth");

const app = express();
const PORT = 8001;

//DB Connection
connectMongoDB("mongodb://127.0.0.1:27017/User-Simulation");

//Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Routes
app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);

app.listen(PORT, () => {
  console.log(`Server Started at PORT:${PORT}`);
});
