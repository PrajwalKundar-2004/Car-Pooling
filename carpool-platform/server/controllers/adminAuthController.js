const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Admin Login
const adminLogin = async (req, res) => {
  const { email, password, secretKey } = req.body;

  try {
    // 1. Verify Secret Key First
    if (secretKey !== process.env.ADMIN_SECRET_KEY) {
      return res.status(401).json({ message: 'Invalid Admin Secret Key' });
    }

    // 2. Find Admin in Database
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Admin account not found' });
    }

    // 3. Verify Password
    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    // 4. Create JWT Token
    const token = jwt.sign(
      { role: 'admin', adminId: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // 5. Set secure HTTP-only cookie
    res.cookie('admin_token', token, {
      httpOnly: true, // Prevents JS access
      secure: process.env.NODE_ENV === 'production', // Send only over HTTPS in production
      sameSite: 'strict', // CSRF protection
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    res.status(200).json({
      success: true,
      message: 'Admin login successful',
      admin: { email: admin.email }
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error during admin login' });
  }
};

// Admin Logout
const adminLogout = async (req, res) => {
  res.cookie('admin_token', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });
  
  res.status(200).json({
    success: true,
    message: 'Admin logged out successfully'
  });
};

module.exports = {
  adminLogin,
  adminLogout
};
