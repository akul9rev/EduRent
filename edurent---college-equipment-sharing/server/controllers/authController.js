import { User } from '../models/User.js';
import { College } from '../models/College.js';
import { generateToken } from '../middleware/auth.js';

// POST /api/auth/register (or /api/auth/register-student)
export const registerStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      college,
      studentId,
      department,
      degree,
      year,
      password,
      confirmPassword
    } = req.body;

    if (!name || !email || !phone || !college || !studentId || !department || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required student registration fields (Full name, email, phone, college, student ID, department, password).'
      });
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Password and confirm password do not match.'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.'
      });
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists. Please log in.'
      });
    }

    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      college,
      studentId,
      department,
      degree: degree || 'B.Tech',
      year: year || '3rd Year',
      password,
      role: 'STUDENT'
    });

    const token = generateToken(newUser._id, newUser.role, newUser.college, newUser.email, newUser.name);

    res.status(201).json({
      success: true,
      message: 'Student account created successfully.',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        college: newUser.college,
        studentId: newUser.studentId,
        department: newUser.department,
        degree: newUser.degree,
        year: newUser.year,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/auth/register-admin
export const registerCollegeAdmin = async (req, res) => {
  try {
    const {
      collegeName,
      officialEmail,
      adminName,
      designation,
      phone,
      address,
      city,
      state,
      country,
      website,
      accreditationId,
      logo,
      password,
      confirmPassword
    } = req.body;

    if (!collegeName || !officialEmail || !adminName || !designation || !phone || !address || !city || !state || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required college admin fields.'
      });
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Password and confirm password do not match.'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.'
      });
    }

    const userExists = await User.findOne({ email: officialEmail.toLowerCase() });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'An admin account with this official email already exists.'
      });
    }

    if (typeof collegeName !== 'string' || !collegeName.trim() || collegeName.length > 160) {
      return res.status(400).json({ success: false, message: 'Invalid college name.' });
    }
    // Match the college name literally, ignoring case.
    let shortName = collegeName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 8) || 'COLLEGE';
    let college = await College.findOne({ name: { $eq: collegeName.trim() } })
      .collation({ locale: 'en', strength: 2 });
    if (!college) {
      college = await College.create({
        name: collegeName,
        shortName,
        logo: logo || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80',
        city,
        state,
        address,
        contactEmail: officialEmail,
        partnerColleges: []
      });
    } else {
      shortName = college.shortName;
    }

    const newAdmin = await User.create({
      name: adminName,
      email: officialEmail.toLowerCase(),
      phone,
      college: shortName,
      studentId: `ADM-${Date.now().toString().slice(-6)}`,
      department: designation,
      designation,
      city,
      state,
      country: country || 'India',
      website: website || '',
      accreditationId: accreditationId || '',
      password,
      role: 'COLLEGE_ADMIN'
    });

    const token = generateToken(newAdmin._id, newAdmin.role, newAdmin.college, newAdmin.email, newAdmin.name);

    res.status(201).json({
      success: true,
      message: 'College admin account created successfully.',
      token,
      user: {
        id: newAdmin._id,
        name: newAdmin.name,
        email: newAdmin.email,
        phone: newAdmin.phone,
        college: newAdmin.college,
        role: newAdmin.role,
        designation: newAdmin.designation
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/auth/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'Account is deactivated. Please contact campus admin.' });
    }

    const token = generateToken(user._id, user.role, user.college, user.email, user.name);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        college: user.college,
        department: user.department,
        year: user.year,
        studentId: user.studentId,
        designation: user.designation
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/auth/me
export const getMe = async (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
};

// POST /api/auth/logout
export const logoutUser = async (req, res) => {
  res.json({ success: true, message: 'Logged out successfully.' });
};
