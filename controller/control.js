const User = require("../models/auth");

async function createUser(req, res) {
  try {
    const { username, password, email } = req.body;

    const user = await User.create({
      username,
      password,
      email,
    });

    await user.save();

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
}
async function getUser(req, res) {
  try {
    console.log("reached");
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.log("Error");
    res.status(500).json({ error: "Failed to fetch users" });
  }
}

module.exports = {
  createUser,
  getUser,
};
