const express = require("express");
const router = express.Router();

const {
  handleUserSignup,
  handleUserLogin,
  handleUserLogout,
  handleIsUserLoggedIn,
} = require("../controller/auth");

router.post("/signup", handleUserSignup);
router.post("/login", handleUserLogin);
router.post("/logout", handleUserLogout);
router.get("/me", handleIsUserLoggedIn);

module.exports = router;
