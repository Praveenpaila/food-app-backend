const bcrypt = require("bcryptjs");
const User = require("../models/user");
exports.user = async (req, res, next) => {
  res.status(200).json({
    success: true,
    message: "this is a userprofile",
  });
};
exports.update = async (req, res, next) => {
  console.log("Called", req.user.userid);
  const user = await User.findById(req.user.userid);
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "user not found",
    });
  }
  const { name, phone, profile, address } = req.body;
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (profile) user.profile = profile;
  if (address) user.address = address;
  await user.save();
  res.status(200).json({
    success: true,
    message: "user data updated successfully",
  });
};

exports.updatePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Old and new password are required",
      });
    }
    const id = req.user.userid;
    const user = await User.findById(id);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });
    }
    console.log("ok1");
    const check = await bcrypt.compare(oldPassword, user.password);
    if (!check) {
      return res.status(400).json({
        success: false,
        message: "invalid",
      });
    }
    console.log("ok2");
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();
    res.status(200).json({
      success: true,
      message: "password updated sucessfully",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "internal error",
    });
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { password } = req.body;
    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Enter the password",
      });
    }
    const id = req.user.userid;
    const user = await User.findById(id);
    const check = bcrypt.compare(password, user.password);
    if (!check) {
      return res.status(400).json({
        success: false,
        message: "invalid password",
      });
    }
    await User.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "user deleted succesfully",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "internal error",
    });
  }
};
