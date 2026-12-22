import crypto from 'node:crypto';
import pool from '../config/postgres.js';
import { recordActivity } from '../services/activityLogService.js';
import { awardPerformancePoints } from '../services/performanceService.js';
import { saveTemporarySelfie } from '../services/selfieStorageService.js';

let initialized;

export const initializeAttendanceTables = () =>
  (initialized ||= pool.query(`
    CREATE TABLE IF NOT EXISTS attendance_records (
      id UUID PRIMARY KEY,
      employee_code TEXT NOT NULL,
      user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      attendance_date DATE NOT NULL,
      work_mode TEXT NOT NULL DEFAULT 'Present',
      status TEXT NOT NULL DEFAULT 'Present',
      check_in_at TIMESTAMPTZ,
      check_out_at TIMESTAMPTZ,
      check_in_time TEXT,
      check_out_time TEXT,
      gps_lat DOUBLE PRECISION,
      gps_lng DOUBLE PRECISION,
      gps_accuracy DOUBLE PRECISION,
      distance_meters DOUBLE PRECISION,
      geofence_verified BOOLEAN NOT NULL DEFAULT FALSE,
      network_verified BOOLEAN NOT NULL DEFAULT FALSE,
      network_ip TEXT,
      network_note TEXT,
      selfie_id TEXT,
      selfie_expires_at TIMESTAMPTZ,
      report_submitted BOOLEAN NOT NULL DEFAULT FALSE,
      notes TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (employee_code, attendance_date)
    );
    CREATE INDEX IF NOT EXISTS attendance_records_date_idx ON attendance_records (attendance_date DESC);

    CREATE TABLE IF NOT EXISTS leave_wfh_requests (
      id UUID PRIMARY KEY,
      request_code TEXT NOT NULL UNIQUE,
      employee_code TEXT NOT NULL,
      user_id UUID REFERENCES users(id) ON DELETE SET NULL,
      employee_name TEXT NOT NULL,
      department TEXT,
      team_name TEXT,
      request_type TEXT NOT NULL CHECK (request_type IN ('Leave', 'WFH')),
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      reason TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
      reviewed_by TEXT,
      review_note TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS leave_wfh_requests_emp_idx ON leave_wfh_requests (employee_code, created_at DESC);
  `));

const getServerDateStr = (date = new Date()) => {
  // Format in Asia/Kolkata or server local date YYYY-MM-DD consistently
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: process.env.ATTENDANCE_TIMEZONE || 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const y = parts.find((p) => p.type === 'year')?.value;
  const m = parts.find((p) => p.type === 'month')?.value;
  const d = parts.find((p) => p.type === 'day')?.value;
  return `${y}-${m}-${d}`;
};

const getServerHHMM = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: process.env.ATTENDANCE_TIMEZONE || 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const h = parts.find((p) => p.type === 'hour')?.value || '09';
  const min = parts.find((p) => p.type === 'minute')?.value || '00';
  return `${h}:${min}`;
};

const toDateOnly = (val) => {
  if (!(val instanceof Date)) return String(val || '').slice(0, 10);
  const y = val.getFullYear();
  const m = String(val.getMonth() + 1).padStart(2, '0');
  const d = String(val.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const haversineMeters = (lat1, lon1, lat2, lon2) => {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const verifyGeofence = (lat, lng, workMode) => {
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng);
  if (!hasCoords) {
    return { valid: false, verified: false, distanceMeters: null, reason: 'Valid GPS coordinates are required for check-in.' };
  }

  const officeLat = Number(process.env.OFFICE_LAT);
  const officeLng = Number(process.env.OFFICE_LNG);
  const radius = Number(process.env.OFFICE_GEOFENCE_RADIUS_METERS || 500);

  if (!Number.isFinite(officeLat) || !Number.isFinite(officeLng)) {
    return { valid: true, verified: true, distanceMeters: null, reason: 'GPS captured (no office geofence coordinates configured).' };
  }

  const distanceMeters = Math.round(haversineMeters(lat, lng, officeLat, officeLng));
  if (workMode === 'WFH') {
    return { valid: true, verified: true, distanceMeters, reason: 'WFH location recorded.' };
  }

  if (distanceMeters > radius) {
    return {
      valid: false,
      verified: false,
      distanceMeters,
      reason: `You are ${distanceMeters}m away from the office geofence (allowed: ${radius}m). Switch to WFH if working remotely.`,
    };
  }

  return { valid: true, verified: true, distanceMeters, reason: `Within office geofence (${distanceMeters}m).` };
};

const verifyOfficeNetwork = (req, workMode) => {
  const forwarded = req.headers['x-forwarded-for'];
  const rawIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || req.ip || '';
  const clientIp = rawIp.replace(/^::ffff:/, '');

  const configured = (process.env.OFFICE_TRUSTED_IPS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (workMode === 'WFH') {
    return {
      verified: true,
      ip: clientIp,
      note: 'Remote WFH network session recorded by server.',
    };
  }

  if (configured.length === 0) {
    return {
      verified: true,
      ip: clientIp,
      note: `Server network check recorded (${clientIp || 'unknown IP'}). Configure OFFICE_TRUSTED_IPS for strict subnet enforcement.`,
    };
  }

  const matched = configured.some((prefix) => clientIp === prefix || clientIp.startsWith(prefix));
  return {
    verified: matched,
    ip: clientIp,
    note: matched
      ? `Verified trusted office network (${clientIp}).`
      : `Client IP (${clientIp}) is outside configured office network ranges.`,
  };
};

const resolveEmployeeContext = async (userId) => {
  const userRes = await pool.query(
    `SELECT u.id, u."fullName", u.email, u.role, e.employee_code, e.department, e.team_id, e.team_name
     FROM users u
     LEFT JOIN employees e ON e.user_id = u.id OR LOWER(e.email) = LOWER(u.email)
     WHERE u.id = $1
     LIMIT 1`,
    [userId],
  );
  const row = userRes.rows[0];
  if (!row) return null;
  return {
    userId: row.id,
    fullName: row.fullName,
    email: row.email,
    role: row.role,
    employeeCode: row.employee_code || `USR-${String(row.id).slice(0, 8).toUpperCase()}`,
    department: row.department || 'Operations',
    teamId: row.team_id || '',
    teamName: row.team_name || '',
  };
};

const mapAttendanceRow = (row) => ({
  id: row.id,
  employeeId: row.employee_code,
  date: toDateOnly(row.attendance_date),
  workMode: row.work_mode,
  status: row.status,
  checkIn: row.check_in_time || null,
  checkOut: row.check_out_time || null,
  checkInAt: row.check_in_at ? new Date(row.check_in_at).toISOString() : null,
  checkOutAt: row.check_out_at ? new Date(row.check_out_at).toISOString() : null,
  gps:
    row.gps_lat != null && row.gps_lng != null
      ? {
          lat: row.gps_lat,
          lng: row.gps_lng,
          accuracy: row.gps_accuracy,
          distanceMeters: row.distance_meters,
          geofenceVerified: row.geofence_verified,
        }
      : null,
  networkVerified: row.network_verified,
  networkNote: row.network_note || '',
  photoVerified: Boolean(row.selfie_id),
  selfieId: row.selfie_id || null,
  selfieExpiresAt: row.selfie_expires_at ? new Date(row.selfie_expires_at).toISOString() : null,
  reportStatus: row.report_submitted ? 'Submitted' : 'Pending',
  notes: row.notes || '',
  source: 'backend',
});

const mapLeaveRow = (row) => ({
  id: row.request_code,
  dbId: row.id,
  employeeId: row.employee_code,
  employeeName: row.employee_name,
  department: row.department || '',
  teamName: row.team_name || '',
  type: row.request_type,
  startDate: toDateOnly(row.start_date),
  endDate: toDateOnly(row.end_date),
  reason: row.reason,
  status: row.status,
  reviewedBy: row.reviewed_by || null,
  reviewNote: row.review_note || '',
  createdAt: row.created_at ? new Date(row.created_at).toISOString() : null,
});

export const getMyAttendance = async (req, res) => {
  try {
    await initializeAttendanceTables();
    const ctx = await resolveEmployeeContext(req.user.id);
    if (!ctx) return res.status(404).json({ success: false, message: 'User not found.' });

    const serverDate = getServerDateStr();
    const recordsRes = await pool.query(
      `SELECT * FROM attendance_records
       WHERE employee_code = $1
       ORDER BY attendance_date DESC
       LIMIT 90`,
      [ctx.employeeCode],
    );

    const leavesRes = await pool.query(
      `SELECT * FROM leave_wfh_requests
       WHERE employee_code = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [ctx.employeeCode],
    );

    const records = recordsRes.rows.map(mapAttendanceRow);
    const todayRecord = records.find((r) => r.date === serverDate) || null;

    return res.json({
      success: true,
      serverDate,
      employeeId: ctx.employeeCode,
      todayRecord,
      records,
      leaveRequests: leavesRes.rows.map(mapLeaveRow),
    });
  } catch (error) {
    console.error('Get my attendance error:', error);
    return res.status(500).json({ success: false, message: 'Failed to load attendance.' });
  }
};

export const checkIn = async (req, res) => {
  try {
    await initializeAttendanceTables();
    const ctx = await resolveEmployeeContext(req.user.id);
    if (!ctx) return res.status(404).json({ success: false, message: 'User not found.' });

    const now = new Date();
    const serverDate = getServerDateStr(now);
    const serverTime = getServerHHMM(now);
    const workMode = req.body?.workMode === 'WFH' ? 'WFH' : 'Present';
    const lat = Number(req.body?.lat);
    const lng = Number(req.body?.lng);
    const accuracy = req.body?.accuracy != null ? Number(req.body.accuracy) : null;
    const selfieDataUrl = req.body?.selfieDataUrl;

    const existingRes = await pool.query(
      `SELECT id, check_in_at FROM attendance_records
       WHERE employee_code = $1 AND attendance_date = $2 LIMIT 1`,
      [ctx.employeeCode, serverDate],
    );
    if (existingRes.rows[0]?.check_in_at) {
      return res.status(409).json({
        success: false,
        message: 'Duplicate check-in prevented: you have already checked in today.',
      });
    }

    const geo = verifyGeofence(lat, lng, workMode);
    if (!geo.valid) {
      return res.status(403).json({ success: false, message: geo.reason });
    }

    const net = verifyOfficeNetwork(req, workMode);
    if (!net.verified && process.env.OFFICE_TRUSTED_IPS) {
      return res.status(403).json({ success: false, message: net.note });
    }

    const selfie = await saveTemporarySelfie({
      employeeCode: ctx.employeeCode,
      userId: ctx.userId,
      attendanceDate: serverDate,
      dataUrl: selfieDataUrl,
    });

    const lateCutoff = process.env.OFFICE_LATE_CUTOFF || '09:30';
    const status =
      workMode === 'WFH' ? 'WFH' : serverTime > lateCutoff ? 'Late' : 'Present';

    const reportCheck = await pool.query(
      `SELECT 1 FROM daily_work_reports WHERE employee_code = $1 AND report_date = $2 LIMIT 1`,
      [ctx.employeeCode, serverDate],
    ).catch(() => ({ rowCount: 0 }));

    const insertRes = await pool.query(
      `INSERT INTO attendance_records (
        id, employee_code, user_id, attendance_date, work_mode, status,
        check_in_at, check_in_time, gps_lat, gps_lng, gps_accuracy, distance_meters,
        geofence_verified, network_verified, network_ip, network_note,
        selfie_id, selfie_expires_at, report_submitted, notes
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11, $12,
        $13, $14, $15, $16,
        $17, $18, $19, $20
      )
      RETURNING *`,
      [
        crypto.randomUUID(),
        ctx.employeeCode,
        ctx.userId,
        serverDate,
        workMode,
        status,
        now,
        serverTime,
        lat,
        lng,
        accuracy,
        geo.distanceMeters,
        geo.verified,
        net.verified,
        net.ip,
        net.note,
        selfie.selfieId,
        selfie.expiresAt,
        reportCheck.rowCount > 0,
        geo.reason,
      ],
    );

    await awardPerformancePoints({
      employeeCode: ctx.employeeCode,
      userId: ctx.userId,
      category: 'attendance',
      eventKey: `attendance:${ctx.employeeCode}:${serverDate}`,
      description: `Marked attendance (${status}) on ${serverDate}`,
    }).catch(() => {});

    recordActivity(req, {
      module: 'Attendance',
      action: 'check_in',
      entityId: ctx.employeeCode,
      description: `Checked in (${status}) at ${serverTime}.`,
    });

    return res.status(201).json({
      success: true,
      message: `Check-in recorded at ${serverTime} (${status}).`,
      record: mapAttendanceRow(insertRes.rows[0]),
      selfieStorage: {
        expiresAt: selfie.expiresAt,
        cassandraTtlEnabled: selfie.storedInCassandra,
      },
    });
  } catch (error) {
    console.error('Check-in error:', error);
    return res.status(400).json({
      success: false,
      message: error.message || 'Check-in failed.',
    });
  }
};

export const checkOut = async (req, res) => {
  try {
    await initializeAttendanceTables();
    const ctx = await resolveEmployeeContext(req.user.id);
    if (!ctx) return res.status(404).json({ success: false, message: 'User not found.' });

    const now = new Date();
    const serverDate = getServerDateStr(now);
    const serverTime = getServerHHMM(now);

    const existingRes = await pool.query(
      `SELECT * FROM attendance_records
       WHERE employee_code = $1 AND attendance_date = $2 LIMIT 1`,
      [ctx.employeeCode, serverDate],
    );
    const record = existingRes.rows[0];

    if (!record || !record.check_in_at) {
      return res.status(400).json({
        success: false,
        message: 'You must check in before checking out.',
      });
    }

    if (record.check_out_at) {
      return res.status(409).json({
        success: false,
        message: 'Duplicate check-out prevented: you have already checked out today.',
      });
    }

    const reportRes = await pool.query(
      `SELECT 1 FROM daily_work_reports WHERE employee_code = $1 AND report_date = $2 LIMIT 1`,
      [ctx.employeeCode, serverDate],
    ).catch(() => ({ rowCount: 0 }));

    if (!record.report_submitted && reportRes.rowCount === 0) {
      return res.status(400).json({
        success: false,
        code: 'DAILY_REPORT_REQUIRED',
        message: 'Please submit your Daily Work Report before checking out.',
      });
    }

    const updatedRes = await pool.query(
      `UPDATE attendance_records
       SET check_out_at = $1,
           check_out_time = $2,
           report_submitted = TRUE,
           updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [now, serverTime, record.id],
    );

    recordActivity(req, {
      module: 'Attendance',
      action: 'check_out',
      entityId: ctx.employeeCode,
      description: `Checked out at ${serverTime}.`,
    });

    return res.json({
      success: true,
      message: `Checked out at ${serverTime}.`,
      record: mapAttendanceRow(updatedRes.rows[0]),
    });
  } catch (error) {
    console.error('Check-out error:', error);
    return res.status(500).json({ success: false, message: 'Check-out failed.' });
  }
};

export const listAuthorizedAttendance = async (req, res) => {
  const role = req.user?.role;
  if (!['super_admin', 'admin', 'team_lead'].includes(role)) {
    return res.status(403).json({
      success: false,
      message: 'Only Team Leads, Admins, and Super Admins can view organization attendance.',
    });
  }

  try {
    await initializeAttendanceTables();
    const { date, employeeId } = req.query;
    const conditions = [];
    const params = [];

    if (date && /^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
      params.push(String(date));
      conditions.push(`a.attendance_date = $${params.length}`);
    }
    if (employeeId) {
      params.push(String(employeeId).trim());
      conditions.push(`a.employee_code = $${params.length}`);
    }

    if (role === 'admin') {
      conditions.push(`COALESCE(e.role, 'Employee') <> 'Super Admin'`);
    } else if (role === 'team_lead') {
      params.push(req.user.id);
      conditions.push(`e.reporting_manager_id = (SELECT employee_code FROM employees WHERE user_id = $${params.length} LIMIT 1)`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const recordsRes = await pool.query(
      `SELECT a.*, e.full_name, e.department, e.team_name, e.role AS emp_role
       FROM attendance_records a
       LEFT JOIN employees e ON e.employee_code = a.employee_code
       ${whereClause}
       ORDER BY a.attendance_date DESC, a.check_in_at DESC NULLS LAST
       LIMIT 300`,
      params,
    );

    const leavesRes = await pool.query(
      `SELECT l.* FROM leave_wfh_requests l
       LEFT JOIN employees e ON e.employee_code = l.employee_code
       ${role === 'team_lead' ? 'WHERE e.reporting_manager_id = (SELECT employee_code FROM employees WHERE user_id = $1 LIMIT 1)' : ''}
       ORDER BY l.created_at DESC
       LIMIT 150`,
      role === 'team_lead' ? [req.user.id] : [],
    );

    return res.json({
      success: true,
      serverDate: getServerDateStr(),
      records: recordsRes.rows.map((row) => ({
        ...mapAttendanceRow(row),
        employeeName: row.full_name || row.employee_code,
        department: row.department || '',
        teamName: row.team_name || '',
      })),
      leaveRequests: leavesRes.rows.map(mapLeaveRow),
    });
  } catch (error) {
    console.error('List authorized attendance error:', error);
    return res.status(500).json({ success: false, message: 'Failed to load attendance records.' });
  }
};

export const createLeaveRequest = async (req, res) => {
  try {
    await initializeAttendanceTables();
    const ctx = await resolveEmployeeContext(req.user.id);
    if (!ctx) return res.status(404).json({ success: false, message: 'User not found.' });

    const type = req.body?.type === 'WFH' ? 'WFH' : 'Leave';
    const startDate = String(req.body?.startDate || '').trim();
    const endDate = String(req.body?.endDate || startDate).trim();
    const reason = String(req.body?.reason || '').trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate) || !reason) {
      return res.status(400).json({
        success: false,
        message: 'Valid start date, end date, and reason are required.',
      });
    }

    const requestCode = `LR-${Date.now().toString().slice(-6)}`;
    const result = await pool.query(
      `INSERT INTO leave_wfh_requests (
        id, request_code, employee_code, user_id, employee_name, department, team_name,
        request_type, start_date, end_date, reason, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'Pending')
      RETURNING *`,
      [
        crypto.randomUUID(),
        requestCode,
        ctx.employeeCode,
        ctx.userId,
        ctx.fullName,
        ctx.department,
        ctx.teamName,
        type,
        startDate,
        endDate,
        reason,
      ],
    );

    return res.status(201).json({
      success: true,
      message: `${type} request submitted.`,
      request: mapLeaveRow(result.rows[0]),
    });
  } catch (error) {
    console.error('Create leave request error:', error);
    return res.status(500).json({ success: false, message: 'Failed to submit request.' });
  }
};

export const updateLeaveRequestStatus = async (req, res) => {
  if (!['super_admin', 'admin', 'team_lead'].includes(req.user?.role)) {
    return res.status(403).json({ success: false, message: 'Not authorized to review requests.' });
  }

  try {
    await initializeAttendanceTables();
    const lookup = String(req.params.id || '').trim();
    const status = req.body?.status;
    const reviewNote = String(req.body?.reviewNote || '').trim();

    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be Approved or Rejected.' });
    }

    const result = await pool.query(
      `UPDATE leave_wfh_requests
       SET status = $1,
           review_note = $2,
           reviewed_by = $3,
           updated_at = NOW()
       WHERE request_code = $4 OR id::text = $4
       RETURNING *`,
      [status, reviewNote, req.user.username || 'Reviewer', lookup],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Request not found.' });
    }

    return res.json({
      success: true,
      request: mapLeaveRow(result.rows[0]),
    });
  } catch (error) {
    console.error('Update leave request error:', error);
    return res.status(500).json({ success: false, message: 'Failed to update request.' });
  }
};
