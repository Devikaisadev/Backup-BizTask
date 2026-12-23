import pool from '../config/postgres.js';

const mapPublicMember = (row) => ({
  id: row.employee_code,
  fullName: row.full_name,
  initials: row.initials,
  avatarUrl: row.avatar_url || null,
  email: row.email,
  contactNumber: row.contact_number || '',
  designation: row.designation,
  department: row.department,
  teamId: row.team_id || '',
  teamName: row.team_name || '',
  role: row.role,
  status: row.status || 'Active',
  responsibilities: Array.isArray(row.responsibilities) ? row.responsibilities : [],
});

export const getMyTeam = async (req, res) => {
  try {
    const userRes = await pool.query(
      `SELECT id, email, "fullName" FROM users WHERE id = $1 LIMIT 1`,
      [req.user.id],
    );
    const user = userRes.rows[0];
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const meRes = await pool.query(
      `SELECT * FROM employees WHERE user_id = $1 OR LOWER(email) = LOWER($2) LIMIT 1`,
      [user.id, user.email],
    );
    const me = meRes.rows[0];

    if (!me) {
      return res.status(200).json({
        success: true,
        team: null,
        members: [],
      });
    }

    const membersRes = me.team_id
      ? await pool.query(
          `SELECT * FROM employees
           WHERE team_id = $1 OR employee_code = $2
           ORDER BY CASE WHEN role = 'Team Lead' THEN 0 ELSE 1 END, full_name ASC`,
          [me.team_id, me.reporting_manager_id || ''],
        )
      : await pool.query(
          `SELECT * FROM employees
           WHERE department = $1
           ORDER BY CASE WHEN role = 'Team Lead' THEN 0 ELSE 1 END, full_name ASC`,
          [me.department],
        );

    const members = membersRes.rows.map(mapPublicMember);
    const teamLead =
      members.find((m) => m.role === 'Team Lead') ||
      members.find((m) => m.id === me.reporting_manager_id) ||
      null;

    const team = {
      id: me.team_id || `dept-${me.department.toLowerCase().replace(/\s+/g, '-')}`,
      name: me.team_name || `${me.department} Team`,
      department: me.department,
      status: 'Active',
      description: `Collaborates on ${me.department} deliverables and operational milestones.`,
      teamLeadId: teamLead?.id || me.reporting_manager_id || null,
      teamLeadName: teamLead?.fullName || me.reporting_manager_name || 'Leadership',
    };

    return res.status(200).json({
      success: true,
      team,
      members,
    });
  } catch (error) {
    console.error('Get my team error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load team details.',
    });
  }
};

export const listTeams = async (req, res) => {
  try {
    const teamLeadFilter = req.user?.role === 'team_lead';
    const result = await pool.query(
      `SELECT team_id, team_name, department,
              MAX(CASE WHEN role = 'Team Lead' THEN employee_code END) AS lead_code,
              MAX(CASE WHEN role = 'Team Lead' THEN full_name END) AS lead_name,
              COUNT(*)::int AS member_count
       FROM employees
       WHERE team_id IS NOT NULL AND team_id <> ''
         AND ($1::boolean=FALSE OR team_id IN (SELECT team_id FROM employees WHERE user_id=$2 AND team_id IS NOT NULL))
       GROUP BY team_id, team_name, department
      ORDER BY team_name ASC`, [teamLeadFilter, req.user?.id || null],
    );

    const teams = result.rows.map((row) => ({
      id: row.team_id,
      name: row.team_name || row.department,
      department: row.department,
      teamLeadId: row.lead_code || null,
      teamLeadName: row.lead_name || 'Leadership',
      memberCount: row.member_count,
      status: 'Active',
    }));

    return res.status(200).json({ success: true, teams });
  } catch (error) {
    console.error('List teams error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load teams.',
    });
  }
};
