import { useState } from 'react';

const todayStr = () => new Date().toISOString().split('T')[0];
const nowTimeStr = () => new Date().toTimeString().slice(0, 8);

function AttendanceForm({ onRecordAdded }) {
  const [formData, setFormData] = useState({
    roll_no: '',
    full_name: '',
    department: 'MCA',
    attendance_date: todayStr(),
    marked_time: nowTimeStr(),
    status: 'Present',
    source: 'Face Recognition',
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback('');

    try {
      const res = await fetch('http://localhost:5000/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Could not save record');
      }

      setFeedback('Attendance log saved.');
      setFormData((prev) => ({
        ...prev,
        roll_no: '',
        full_name: '',
        marked_time: nowTimeStr(),
      }));
      onRecordAdded();
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h2>Log Attendance Entry</h2>
      <input
        type="text"
        name="roll_no"
        placeholder="Roll No (e.g. MCA04)"
        value={formData.roll_no}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="full_name"
        placeholder="Student Full Name"
        value={formData.full_name}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
      />
      <input
        type="date"
        name="attendance_date"
        value={formData.attendance_date}
        onChange={handleChange}
        required
      />
      <input
        type="time"
        step="1"
        name="marked_time"
        value={formData.marked_time}
        onChange={handleChange}
        required
      />
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="Present">Present</option>
        <option value="Late">Late</option>
        <option value="Absent">Absent</option>
      </select>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Saving...' : 'Add Attendance'}
      </button>
      {feedback && <p className="feedback">{feedback}</p>}
    </form>
  );
}

export default AttendanceForm;
