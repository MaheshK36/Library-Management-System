const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Issue = require("../models/Issue");

const getMembers = async (_, res) => {
  const members = await User.find({ role: "member" }).select("-password -refreshToken");
  return res.json(members);
};

const getMemberById = async (req, res) => {
  const member = await User.findOne({ _id: req.params.id, role: "member" }).select(
    "-password -refreshToken"
  );
  if (!member) return res.status(404).json({ message: "Member not found" });

  const history = await Issue.find({ member: member._id })
    .populate("book", "title author ISBN genre")
    .sort({ createdAt: -1 });

  return res.json({ member, history });
};

const updateMemberStatus = async (req, res) => {
  const { isActive } = req.body;
  const member = await User.findOneAndUpdate(
    { _id: req.params.id, role: "member" },
    { isActive: Boolean(isActive) },
    { new: true }
  ).select("-password -refreshToken");

  if (!member) return res.status(404).json({ message: "Member not found" });
  return res.json(member);
};

const updateOwnProfile = async (req, res) => {
  const { name, password } = req.body;
  const user = await User.findById(req.user._id);

  if (name) user.name = name;
  if (password) {
    user.password = await bcrypt.hash(password, 10);
  }
  await user.save();

  return res.json({
    message: "Profile updated successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  });
};

module.exports = {
  getMembers,
  getMemberById,
  updateMemberStatus,
  updateOwnProfile,
};
