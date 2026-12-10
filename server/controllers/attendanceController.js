const db = require('../config/db');

const getAttendanceLogs = async (req, res) => {
  try {
    const { search = '', status = '', date = '' } = req.query;

    let sql = `
      SELECT
        a.id,
        s.roll_no,
        s.full_name,
        s.department,
        DATE_FORMAT(a.attendance_date, '%Y-%m-%d') AS attendance_date,
        a.marked_time,
        a.status,
        a.source
      FROM attendance_logs a
      INNER JOIN students s ON a.student_id = s.id
      WHERE 1=1
    `;
    const params = [];

    if (search.trim()) {
      sql += ' AND (s.full_name LIKE ? OR s.roll_no LIKE ?)';
      const term = `%${search.trim()}%`;
      params.push(term, term);
    }

    if (status && status !== 'All') {
      sql += ' AND a.status = ?';
      params.push(status);
    }

    if (date) {
      sql += ' AND a.attendance_date = ?';
      params.push(date);
    }

    sql += ' ORDER BY a.attendance_date DESC, a.marked_time DESC';

    const [rows] = await db.query(sql, params);
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    console.error('Error fetching attendance:', err);
    res.status(500).json({ success: false, message: 'Failed to load attendance logs' });
  }
};

const createAttendanceLog = async (req, res) => {
  try {
    const { roll_no, full_name, department = 'MCA', attendance_date, marked_time, status = 'Present', source = 'Face Recognition' } = req.body;

    if (!roll_no || !full_name || !attendance_date || !marked_time) {
      return res.status(400).json({
        success: false,
        message: 'roll_no, full_name, attendance_date, and marked_time are required',
      });
    }

    const [existing] = await db.query('SELECT id FROM students WHERE roll_no = ?', [roll_no.trim()]);
    let studentId;

    if (existing.length > 0) {
      studentId = existing[0].id;
    } else {
      const [insertStudent] = await db.query(
        'INSERT INTO students (roll_no, full_name, department) VALUES (?, ?, ?)',
        [roll_no.trim(), full_name.trim(), department.trim() || 'MCA']
      );
      studentId = insertStudent.insertId;
    }

    const [result] = await db.query(
      `INSERT INTO attendance_logs (student_id, attendance_date, marked_time, status, source)
       VALUES (?, ?, ?, ?, ?)`,
      [studentId, attendance_date, marked_time, status, source]
    );

    res.status(201).json({
      success: true,
      message: 'Attendance recorded successfully',
      id: result.insertId,
    });
  } catch (err) {
    console.error('Error creating attendance:', err);
    res.status(500).json({ success: false, message: 'Failed to record attendance' });
  }
};

const updateAttendanceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowedStatuses = ['Present', 'Absent', 'Late'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const [result] = await db.query(
      'UPDATE attendance_logs SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Attendance record not found' });
    }

    res.status(200).json({ success: true, message: 'Status updated' });
  } catch (err) {
    console.error('Error updating attendance:', err);
    res.status(500).json({ success: false, message: 'Failed to update status' });
  }
};

const deleteAttendanceLog = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM attendance_logs WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Attendance record not found' });
    }

    res.status(200).json({ success: true, message: 'Attendance record deleted' });
  } catch (err) {
    console.error('Error deleting attendance:', err);
    res.status(500).json({ success: false, message: 'Failed to delete record' });
  }
};

module.exports = {
  getAttendanceLogs,
  createAttendanceLog,
  updateAttendanceStatus,
  deleteAttendanceLog,
};
