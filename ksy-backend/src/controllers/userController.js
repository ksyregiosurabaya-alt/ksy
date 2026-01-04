const User = require("../models/userModel");
const bcrypt = require("bcrypt");

exports.createUser = async (req, res) => {
  try {
    const { name, username, password, createdBy } = req.body;

    if (!name || !username || !password) {
      return res.status(400).json({
        message: "Semua kolom wajib diisi",
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      username,
      password: hash,
      createdBy,
    });

    res.status(201).json({
      message: "Berhasil menambahkan pengguna baru",
      user,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getUsers = async (req, res) => {
  const users = await User.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(users);
};

exports.getUserById = async (req, res) => {
  const user = await User.findOne({
    _id: req.params.id,
    status: true,
  });
  res.json(user);
};

exports.updateUser = async (req, res) => {
  const { name, username, password, updatedBy } = req.body;

  if (!name || !username) {
    return res.status(400).json({
      message: "Nama atau username tidak boleh kosong",
    });
  }

  let newData = { name, username, updatedBy };

  if (password && password.trim() !== "") {
    newData.password = await bcrypt.hash(password, 10);
  }

  const user = await User.findByIdAndUpdate(req.params.id, newData, {
    new: true,
  });

  res.status(200).json({
    message: "Berhasil memperbarui data pengguna",
    user,
  });
};

exports.deleteUser = async (req, res) => {
  const { updatedBy } = req.body;

  const user = await User.findByIdAndUpdate(req.params.id, {
    status: false,
    updatedBy,
  });

  res.status(200).json({
    message: "Berhasil menghapus data pengguna",
    user,
  });
};
