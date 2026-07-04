const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    first_name: { type: String },
    last_name: { type: String },
    email: {
      type: String,
      unique: true,
    },
    job_title: {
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

module.exports = User;
