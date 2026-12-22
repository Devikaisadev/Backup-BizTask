import pool from '../config/postgres.js';
import { getPerformanceLeaderboard, SCORE_WEIGHTS } from '../services/performanceService.js';

export const getLeaderboard = async (req, res) => {
  try {
    const period = String(req.query?.period || 'monthly').toLowerCase();
    const empRes = await pool.query(
      `SELECT employee_code FROM employees WHERE user_id = $1 LIMIT 1`,
      [req.user.id],
    );
    const currentEmployeeCode = empRes.rows[0]?.employee_code || null;

    const data = await getPerformanceLeaderboard({ period, currentEmployeeCode });
    return res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    console.error('Get performance leaderboard error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load performance leaderboard.',
    });
  }
};

export const getMyPerformance = async (req, res) => {
  try {
    const empRes = await pool.query(
      `SELECT employee_code FROM employees WHERE user_id = $1 LIMIT 1`,
      [req.user.id],
    );
    const employeeCode = empRes.rows[0]?.employee_code;
    if (!employeeCode) {
      return res.json({
        success: true,
        totalPoints: 0,
        weights: SCORE_WEIGHTS,
        history: [],
      });
    }

    const histRes = await pool.query(
      `SELECT category, points, description, awarded_at
       FROM performance_points
       WHERE employee_code = $1
       ORDER BY awarded_at DESC
       LIMIT 30`,
      [employeeCode],
    );

    const totalRes = await pool.query(
      `SELECT COALESCE(SUM(points), 0)::int AS total FROM performance_points WHERE employee_code = $1`,
      [employeeCode],
    );

    return res.json({
      success: true,
      employeeId: employeeCode,
      totalPoints: totalRes.rows[0]?.total || 0,
      weights: SCORE_WEIGHTS,
      history: histRes.rows,
    });
  } catch (error) {
    console.error('Get my performance error:', error);
    return res.status(500).json({ success: false, message: 'Failed to load performance points.' });
  }
};
