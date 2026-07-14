const User = require("../model/user");

async function handleGetAllUsers(req, res) {
  const allDbUsers = await User.find({});
  return res.json(allDbUsers);
}

async function handleGetUserById(req, res) {
  const user = await User.findOne({ userId: Number(req.params.id) });
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json(user);
}

async function handleDeleteUserById(req, res) {
  const user = await User.findOneAndDelete({ userId: Number(req.params.id) });
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  return res.json({ message: "User deleted" });
}

async function handleCreateUser(req, res) {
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
  const newUserId = lastUser ? lastUser.userId + 1 : 1;

  try {
    const result = await User.create({
      first_name: body.first_name,
      last_name: body.last_name,
      email: body.email,
      gender: body.gender,
      job_title: body.job_title,
      userId: newUserId,
    });
  } catch (err) {
    return res.status(400).json({ msg: "Email Already Exists" });
  }

  return res.status(201).json({ msg: "User Created", id: newUserId });
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleDeleteUserById,
  handleCreateUser,
};
