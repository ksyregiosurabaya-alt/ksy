const Member = require("../models/memberModel");
const bcrypt = require("bcrypt");

exports.createMember = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      placeOfBirth,
      dateOfBirth,
      address,
      phoneNumber,
      joinDate,
      memberStatus,
      positions,
      areas,
      createdBy,
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !joinDate ||
      !memberStatus ||
      !positions.length ||
      !areas.length
    ) {
      return res.status(400).json({
        message: "Semua kolom wajib diisi",
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const member = await Member.create({
      name,
      email,
      password: hash,
      placeOfBirth,
      dateOfBirth,
      address,
      phoneNumber,
      joinDate,
      memberStatus,
      positions,
      areas,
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
  const members = await Member.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name")
    .lean();

  const formatted = members.map((member) => {
    const position = (member.positions || [])
      .map((position, index) => `${position} - ${member.areas?.[index] || ""}`)
      .join(" | ");

    return {
      ...member,
      position,
    };
  });

  res.json(formatted);
};

exports.getMemberById = async (req, res) => {
  const member = await Member.findById(req.params.id);
  res.json(member);
};

exports.updateMember = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      placeOfBirth,
      dateOfBirth,
      address,
      phoneNumber,
      joinDate,
      memberStatus,
      positions,
      areas,
      updatedBy,
    } = req.body;

    if (
      !name ||
      !email ||
      !joinDate ||
      !memberStatus ||
      !positions.length ||
      !areas.length
    ) {
      return res.status(400).json({
        message:
          "Nama, email, tanggal bergabung, status anggota, jabatan, dan area tidak boleh kosong",
      });
    }

    let newData = {
      name,
      email,
      placeOfBirth,
      dateOfBirth,
      address,
      phoneNumber,
      joinDate,
      memberStatus,
      positions,
      areas,
      updatedBy,
    };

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
      res.status(400).json({ message: error.message });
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
