const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// REGISTER
exports.registerUser = async (req, res) => {
  // your register code here
};

// LOGIN
exports.loginUser = async (req, res) => {
  // your login code here
};

// UPDATE
exports.updateUser = async (req, res) => {
  const { name, email, password } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (name) user.name = name;
  if (email) user.email = email;

  if (password) user.password = await bcrypt.hash(password, 10);

  const updatedUser = await user.save();
  const userObj = updatedUser.toObject();
  delete userObj.password;

  res.json({ message: "Profile updated successfully", user: userObj });
};

// DELETE
exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.json({ message: "User deleted successfully" });
};
