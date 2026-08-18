const User = require("../models/userModel");
const Member = require("../models/memberModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const createToken = (user) => {
  return jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
};
const createTokenMember = (member) => {
  return jwt.sign(
    { id: member._id, email: member.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({
    username: { $regex: `^${username}$`, $options: "i" },
    status: true,
  });
  if (!user) return res.status(400).json({ msg: "Invalid credentials" });

  if (!user.status) return res.status(403).json({ msg: "User inactive" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ msg: "Invalid credentials" });

  res.json({
    user: {
      id: user._id,
      name: user.name,
      username: user.username,
      status: user.status,
    },
    token: createToken(user),
  });
};

exports.memberLogin = async (req, res) => {
  const { email, password } = req.body;

  const member = await Member.findOne({
    email: { $regex: `^${email}$`, $options: "i" },
    status: true,
  });
  if (!member) return res.status(400).json({ msg: "Invalid credentials" });

  if (!member.status) return res.status(403).json({ msg: "Member inactive" });

  const match = await bcrypt.compare(password, member.password);
  if (!match) return res.status(400).json({ msg: "Invalid credentials" });

  res.json({
    member: {
      id: member._id,
      name: member.name,
      email: member.email,
      status: member.status,
    },
    token: createTokenMember(member),
  });
};
