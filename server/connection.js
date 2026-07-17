const mongoose = require("mongoose");

async function connectMongoDB(url) {
  return mongoose
    .connect(url)
    .then(() => {
      return console.log("MongoDB Connected!");
    })
    .catch((err) => {
      console.log(err);
    });
}

module.exports = { connectMongoDB };
