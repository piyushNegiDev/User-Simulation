const express = require("express");
const router = express.Router();

const {
  handleGetAllUsers,
  handleGetUserById,
  handleDeleteUserById,
  handleCreateUser,
} = require("../controller/user");

router.route("/").get(handleGetAllUsers).post(handleCreateUser);

router.route("/:id").get(handleGetUserById).delete(handleDeleteUserById);

module.exports = router;
