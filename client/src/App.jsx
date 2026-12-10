import { useCallback, useEffect, useState } from 'react';
import AttendanceForm from './components/AttendanceForm';
import AttendanceTable from './components/AttendanceTable';

const API_BASE = 'http://localhost:5000/api/attendance';

function App() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (statusFilter !== 'All') params.set('status', statusFilter);
      if (dateFilter) params.set('date', dateFilter);

      const queryString = params.toString();
      const url = queryString ? `${API_BASE}?${queryString}` : API_BASE;

      const res = await fetch(url);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to fetch logs');
      }
      setLogs(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, dateFilter]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchLogs();
      }
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchLogs();
      }
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const presentCount = logs.filter((item) => item.status === 'Present').length;

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Face Recognition Attendance Dashboard</h1>
          <p>React.js + Node.js + Express.js + MySQL</p>
        </div>
        <div className="summary-pill">
          Showing: <strong>{logs.length}</strong> | Present: <strong>{presentCount}</strong>
        </div>
      </header>

      <AttendanceForm onRecordAdded={fetchLogs} />

      <section className="card filters">
        <input
          type="text"
          placeholder="Search by name or roll number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Late">Late</option>
          <option value="Absent">Absent</option>
        </select>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
        <button
          type="button"
          className="secondary-btn"
          onClick={() => {
            setSearch('');
            setStatusFilter('All');
            setDateFilter('');
          }}
        >
          Reset
        </button>
      </section>

      {error && <p className="error-text">{error}</p>}

      <AttendanceTable
        logs={logs}
        loading={loading}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
