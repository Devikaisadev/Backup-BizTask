import jwt from 'jsonwebtoken';
import 'dotenv/config';
import pool from '../config/postgres.js';

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token is required.',
      });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded?.id) return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
    const account = await pool.query(`SELECT id, "fullName", email, role, "accountStatus", "mustChangePassword"
      FROM users WHERE id=$1 LIMIT 1`, [decoded.id]);
    const user = account.rows[0];
    if (!user || user.accountStatus !== 'Active') return res.status(401).json({ success: false, message: 'Session is no longer valid.' });
    const passwordChangeAllowed = req.baseUrl === '/api/auth' && ['/me', '/change-password'].includes(req.path);
    if (user.mustChangePassword && !passwordChangeAllowed) {
      return res.status(403).json({ success: false, message: 'Change your temporary password before using the application.' });
    }
    req.user = { id: user.id, role: user.role, username: user.fullName, email: user.email, mustChangePassword: user.mustChangePassword };
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError' || error.name === 'NotBeforeError') {
      return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
    }
    console.error('Authentication verification failed:', error.message);
    return res.status(503).json({ success: false, message: 'Authentication service is temporarily unavailable.' });
  }
};

export const requireAdminOrSuperAdmin = (req, res, next) => {
  const role = req.user?.role;
  if (role !== 'super_admin' && role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Only Super Admin or Admin can manage employees.',
    });
  }
  next();
};
