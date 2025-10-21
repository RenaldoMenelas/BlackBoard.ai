// components/StudentListModal.js
import { useState, useEffect } from 'react';

const StudentListModal = ({ classId, isOpen, onClose }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && classId) {
      // Fetch students for the specified class when the modal opens
      fetch(`/api/classes/${classId}/students`)
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(data => {
          setStudents(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching students:', error);
          setError('Error fetching students');
          setLoading(false);
        });
    }
  }, [classId, isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, left: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
    <div style={{  borderRadius: '', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', padding: '1rem', width: '100%', maxWidth: '64rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <header style={{color:'white', fontSize: '1.25rem', fontWeight: 600 }}>Students in Class</header>
        <button onClick={onClose} style={{ backgroundColor:'transparent' ,color: '#f56565', border:'1px solid white' }}>X</button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <div style={{ display: 'flex', overflowX: 'auto' }}>
        {students.map(student => (
          <div key={student.id} style={{ color:'white', padding: '0.5rem 1rem', borderBottom: '1px solid #e5e7eb', margin: '0.25rem', borderRadius: '0.25rem' }}>
            {student.name}
            
          </div>
          
        ))}
      </div>
    </div>
  </div>
  );
};

export default StudentListModal;
