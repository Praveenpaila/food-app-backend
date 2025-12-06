const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
require("dotenv").config();
const generateToken = (userid, userRole) => {
  return jwt.sign({ userid, userRole }, process.env.JWTKEY, {
    expiresIn: "10m",
  });
};
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "enter all the details",
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "email not registered plese signup",
      });
    }
    const pass = await bcrypt.compare(password, user.password);
    if (!pass) {
      return res.status(400).json({
        success: false,
        message: "invalid password",
      });
    }
    const token = generateToken(user._id, user.role);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: email,
        name: user.name,
        phone: user.phone,
        role: user.role,
        address: user.address,
        profile: user.profile,
      },
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      err: err.message,
    });
  }
};
exports.signup = async (req, res, next) => {
  try {
    const { name, email, phone, address, password, profile, answer } = req.body;
    if (!name || !email || !phone || !address || !password || !answer) {
      return res.status(400).json({
        success: false,
        message: "please enter all the details",
      });
    }
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "email already exist please login",
      });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    const createuser = await User.create({
      name,
      email,
      phone,
      address,
      profile,
      password: hashedpassword,
      answer,
    });
    const token = generateToken(createuser._id, createuser.role);
    res.status(200).json({
      success: true,
      token,
      user: {
        id: createuser._id,
        name,
        email,
        phone,
        profile,
        role: createuser.role,
      },
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err,
    });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, password, answer } = req.body;

    // 1️⃣ Validate input
    if (!email || !password || !answer) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // 2️⃣ Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid user",
      });
    }

    // 3️⃣ Verify security answer
    if (user.answer !== answer) {
      return res.status(400).json({
        success: false,
        message: "Incorrect security answer",
      });
    }

    // 4️⃣ Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5️⃣ Update password
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};
