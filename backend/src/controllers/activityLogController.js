import { getActivityLog, listActivityLogs } from '../services/activityLogService.js';

const sendStoreError = (res, operation, error) => {
  console.error(`${operation} activity logs error:`, error.message);
  return res.status(503).json({ success: false, message: 'Activity log storage is temporarily unavailable.' });
};

export const listActivityLogEntries = async (req, res) => {
  try {
    const result = await listActivityLogs(req.query);
    if (result.error) return res.status(400).json({ success: false, message: result.error });
    return res.json({ success: true, ...result });
  } catch (error) {
    return sendStoreError(res, 'List', error);
  }
};

export const getActivityLogEntry = async (req, res) => {
  try {
    const result = await getActivityLog(req.params.id);
    if (result?.error) return res.status(400).json({ success: false, message: result.error });
    if (!result) return res.status(404).json({ success: false, message: 'Activity log entry not found.' });
    return res.json({ success: true, activity: result });
  } catch (error) {
    return sendStoreError(res, 'Get', error);
  }
};
