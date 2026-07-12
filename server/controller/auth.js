const Account = require("../model/account");
const jwt = require("jsonwebtoken");

async function handleUserSignup(req, res) {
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

async function handleUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await Account.findOne({ email });
  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  if (user.password !== password) {
    return res.status(401).json({
      message: "Invalid password",
    });
  }

  const token = jwt.sign(
    {
      userId: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.json({
    success: true,
    user: {
      id: user._id,
      user_name: user.user_name,
      email: user.email,
    },
  });
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};
