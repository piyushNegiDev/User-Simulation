const Account = require("../model/account");

async function handleUserSignup(req, res) {
  console.log(req.body);
  const { user_name, email, password } = req.body;
  await Account.create({
    user_name,
    email,
    password,
  });
  return res
    .status(201)
    .json({ success: true, message: "User Created Successfully!" });
}

async function handleUserLogin(req, res) {}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};
