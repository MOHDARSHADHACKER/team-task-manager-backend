const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/user');

// ✅ REGISTER
const register = async (req, res, next) => {
  const { username, email, password, role } = req.body;

  try {
    // 🔐 HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'member' // default member
    });

    await user.save();

    res.json({ message: 'Registration successful' });
  } catch (error) {
    next(error);
  }
};

// ✅ LOGIN
const login = async (req, res, next) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // 🔐 PASSWORD CHECK
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    // 🔐 JWT TOKEN
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role   // 🔥 IMPORTANT
      },
      process.env.SECRET_KEY,
      { expiresIn: '1d' }
    );

    res.json({
      username: user.username,
      email: user.email,
      token,
      role: user.role   // 🔥 FRONTEND KE LIYE IMPORTANT
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };