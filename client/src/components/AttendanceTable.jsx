function AttendanceTable({ logs, loading, onStatusChange, onDelete }) {
  if (loading) {
    return <p className="status-text">Loading attendance records...</p>;
  }

  if (logs.length === 0) {
    return <p className="status-text">No matching attendance records found.</p>;
  }

  return (
    <div className="table-wrap card">
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student Name</th>
            <th>Dept</th>
            <th>Date</th>
            <th>Time</th>
            <th>Source</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((row) => (
            <tr key={row.id}>
              <td>{row.roll_no}</td>
              <td>{row.full_name}</td>
              <td>{row.department}</td>
              <td>{row.attendance_date}</td>
              <td>{row.marked_time}</td>
              <td>{row.source}</td>
              <td>
                <select
                  value={row.status}
                  onChange={(e) => onStatusChange(row.id, e.target.value)}
                >
                  <option value="Present">Present</option>
                  <option value="Late">Late</option>
                  <option value="Absent">Absent</option>
                </select>
              </td>
              <td>
                <button
                  type="button"
                  className="danger-btn"
                  onClick={() => onDelete(row.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;
