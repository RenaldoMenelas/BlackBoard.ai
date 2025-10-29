'use client';
import { useEffect, useState } from 'react';

export default function TeacherGradesPage() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all teacher classes
  useEffect(() => {
    const fetchClasses = async () => {
      const res = await fetch('/api/teacher/classes', { credentials: 'include' });
      const data = await res.json();
      setClasses(data);
    };
    fetchClasses();
  }, []);

  // Fetch grades for selected class
  useEffect(() => {
    if (!selectedClass) return;
    const fetchGrades = async () => {
      setLoading(true);
      const res = await fetch(`/api/teacher/class/${selectedClass}/grades`, { credentials: 'include' });
      const data = await res.json();
      setGrades(data);
      setLoading(false);
    };
    fetchGrades();
  }, [selectedClass]);

  return (
    <div style={{ padding: 30 }}>
      <h1 style={{ textAlign: 'center', color: 'grey' }}>Teacher Grade Overview</h1>

      <select
        style={{ padding: 10, margin: '20px 0', borderRadius: 4 }}
        onChange={(e) => setSelectedClass(e.target.value)}
        value={selectedClass || ''}
      >
        <option value="">Select a Class</option>
        {classes.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      {loading && <p>Loading student grades...</p>}
      {!loading && grades.length === 0 && selectedClass && <p>No submissions yet for this class.</p>}

      {!loading && grades.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: 10 }}>Student</th>
              <th style={{ padding: 10 }}>Assignment</th>
              <th style={{ padding: 10 }}>Feedback</th>
              <th style={{ padding: 10 }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.grade_id}>
                <td style={{ padding: 10 }}>{g.student_name}</td>
                <td style={{ padding: 10 }}>{g.assignment_title}</td>
                <td style={{ padding: 10, whiteSpace: 'pre-wrap' }}>{g.feedback}</td>
                <td style={{ padding: 10 }}>
                  {new Date(g.submitted_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
