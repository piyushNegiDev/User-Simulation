const Account = require("../model/account");
const jwt = require("jsonwebtoken");

async function handleUserSignup(req, res) {
  const { user_name, email, password } = req.body;
  try {
    await Account.create({
      user_name,
      email,
      password,
    });
    return res
      .status(201)
      .json({ success: true, message: "User Created Successfully!" });
  } catch (error) {
    return res
      .status(400)
      .json({ success: false, message: "Email already exists" });
  }
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await Account.findOne({ email });
  if (!user) {
    return res.status(404).json({
      message: "Invalid Credentials",
    });
  }

  if (user.password !== password) {
    return res.status(401).json({
      message: "Invalid Credentials",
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

async function handleUserLogout(req, res) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  return res.json({ success: true, message: "Logout successfully!" });
}

async function handleIsUserLoggedIn(req, res) {
  const userToken = req.cookies.token;

  if (!userToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(userToken, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }

  return res.status(200).json({ success: true });
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
  handleUserLogout,
  handleIsUserLoggedIn,
};
