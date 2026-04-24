const Member = require("../models/memberModel");

const parseHobbies = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value
    .split(",")
    .map((hobby) => hobby.trim())
    .filter(Boolean);
};

const getMembers = async (_req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json({ success: true, data: members });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch members" });
  }
};

const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }
    return res.json({ success: true, data: member });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid member id" });
  }
};

const createMember = async (req, res) => {
  try {
    const avatar = req.file ? `/uploads/${req.file.filename}` : "";
    const newMember = await Member.create({
      ...req.body,
      hobbies: parseHobbies(req.body.hobbies),
      avatar,
    });

    res.status(201).json({ success: true, data: newMember, message: "Member added" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }
    return res.status(400).json({ success: false, message: error.message });
  }
};

const updateMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }

    const nextAvatar = req.file ? `/uploads/${req.file.filename}` : member.avatar;
    member.name = req.body.name ?? member.name;
    member.email = req.body.email ?? member.email;
    member.phone = req.body.phone ?? member.phone;
    member.hobbies = req.body.hobbies ? parseHobbies(req.body.hobbies) : member.hobbies;
    member.avatar = nextAvatar;

    const updatedMember = await member.save();
    return res.json({ success: true, data: updatedMember, message: "Member updated" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }
    return res.status(400).json({ success: false, message: error.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }

    await member.deleteOne();
    return res.json({ success: true, message: "Member deleted" });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid member id" });
  }
};

module.exports = {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
};
