const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const publicUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  phone: u.phone,
  city: u.city,
});

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, city } = req.body || {};

    // Schema ka minlength hashed password pe lagta hai, isliye yahan check zaroori hai
    if (typeof password !== "string" || password.length < 6) {
      return res
        .status(400)
        .json({ message: "password must be at least 6 characters long." });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      phone,
      city,
    });

    res
      .status(201)
      .json({ token: createToken(user._id), user: publicUser(user) });
  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: "Email already registered" });
    if (err.name === "ValidationError")
      return res.status(400).json({ message: err.message });
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Email aur password do" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok)
      return res.status(401).json({ message: "Invalid email or password" });

    res.json({ token: createToken(user._id), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
