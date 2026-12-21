import jwt from 'jsonwebtoken';
import 'dotenv/config';

export const verifyToken = (req, res, next) => {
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

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.',
    });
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