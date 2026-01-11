const Member = require("../models/memberModel");
const bcrypt = require("bcrypt");

exports.createMember = async (req, res) => {
  try {
    const { name, email, password, createdBy } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Semua kolom wajib diisi",
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const member = await Member.create({
      name,
      email,
      password: hash,
      createdBy,
    });

    res.status(201).json({
      message: "Berhasil menambahkan anggota baru",
      member,
    });
  } catch (error) {
    if (error.codeName === "DuplicateKey" || error.code === 11000) {
      res.status(400).json({ message: "Email sudah digunakan" });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
};

exports.getMembers = async (req, res) => {
  const members = await Member.find()
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(members);
};

exports.getMemberById = async (req, res) => {
  const member = await Member.findById(req.params.id);
  res.json(member);
};

exports.updateMember = async (req, res) => {
  try {
    const { name, email, password, updatedBy } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Nama atau email tidak boleh kosong",
      });
    }

    let newData = { name, email, updatedBy };

    if (password && password.trim() !== "") {
      newData.password = await bcrypt.hash(password, 10);
    }

    const member = await Member.findByIdAndUpdate(req.params.id, newData, {
      new: true,
    });

    res.status(200).json({
      message: "Berhasil memperbarui data anggota",
      member,
    });
  } catch (error) {
    if (error.codeName === "DuplicateKey" || error.code === 11000) {
      res.status(400).json({ message: "Email sudah digunakan" });
    } else {
      res.status(400).json({ message: err.message });
    }
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const { updatedBy } = req.body;

    const member = await Member.findByIdAndUpdate(req.params.id, {
      status: false,
      updatedBy,
    });

    res.status(200).json({
      message: "Berhasil menghapus data anggota",
      member,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
