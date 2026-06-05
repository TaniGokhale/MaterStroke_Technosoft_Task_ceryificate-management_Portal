const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    

    const isMatch = await bcrypt.compare(user.password);

  
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      msg: "Login Successful",
      user,
      token,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};