const express = require('express');
const router = express.Router();
const {
  getAttendanceLogs,
  createAttendanceLog,
  updateAttendanceStatus,
  deleteAttendanceLog,
} = require('../controllers/attendanceController');

router.get('/', getAttendanceLogs);
router.post('/', createAttendanceLog);
router.patch('/:id/status', updateAttendanceStatus);
router.delete('/:id', deleteAttendanceLog);

module.exports = router;
