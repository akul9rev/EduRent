import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET || 'edurent_dev_secret_key_2026_super_secure';

export const authenticate = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      
      // Attempt DB user lookup or use payload
      const user = await User.findById(decoded.id).select('-password');
      if (user) {
        req.user = user;
      } else {
        req.user = {
          _id: decoded.id,
          id: decoded.id,
          email: decoded.email,
          role: decoded.role,
          college: decoded.college,
          name: decoded.name || 'User'
        };
      }
      return next();
    } catch (error) {
      return res.status(401).json({ success: false, message: 'Not authorized, token failed.' });
    }
  }

  // Fallback demo user if header missing in demo mode
  if (process.env.NODE_ENV !== 'production') {
    req.user = {
      _id: 'demo-student-id',
      id: 'demo-student-id',
      email: 'student@srmist.edu.in',
      role: 'STUDENT',
      college: 'SRM IST',
      name: 'Aditya Verma'
    };
    return next();
  }

  return res.status(401).json({ success: false, message: 'Not authorized, no token provided.' });
};

export const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role (${req.user ? req.user.role : 'Guest'}) is not authorized to access this resource.`
      });
    }
    next();
  };
};

export const generateToken = (userId, role, college, email, name) => {
  return jwt.sign({ id: userId, role, college, email, name }, JWT_SECRET, {
    expiresIn: '30d'
  });
};
