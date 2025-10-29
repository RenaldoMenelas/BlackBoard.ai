'use client'
import React, { useState, useEffect } from 'react';
import CreateClassForm from './CreateClassForm';
import StudentListModal from './StudentListModal';

function TeacherHomePage() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [classes, setClasses] = useState([]);
  const [studentModalIsOpen, setStudentModalIsOpen] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to fetch classes from the server
  const fetchClasses = () => {
    setIsLoading(true); // Start loading
    fetch('/api/teacher/classes')
      .then((response) => {
        if (!response.ok) {
          console.error(`Error: ${response.status} - ${response.statusText}`);
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setClasses(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching classes:', error);
        setError(error.message);
        setIsLoading(false);
      });
  };

  // Fetch classes initially
  useEffect(() => {
    fetchClasses();
  }, []);

  const handleClassClick = (classId) => {
    setSelectedClassId(classId);
    setStudentModalIsOpen(true);
  };

  const handleDeleteClass = (classId) => {
    console.log('Deleting class with id:', classId);
  };

  const onClassCreated = () => {
    fetchClasses(); // Refetch classes immediately after creation
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ backgroundColor: '#f7f7f7', width: '100%' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <header style={{ width: '100%', padding: '10px 0', textAlign: 'center' }}>
          Class Management Dashboard
        </header>
        <CreateClassForm isOpen={modalIsOpen} onClose={() => setModalIsOpen(false)} onClassCreated={onClassCreated} />

        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#f7f7f7' }}>
          <button
            onClick={() => setModalIsOpen(true)}
            style={{
              marginLeft: '22px',
              boxShadow: '10px 5px 5px #a09fa3',
              border: 'none',
              borderRadius: '3px',
              maxWidth: '220px',
              padding: '10px 0',
              color: 'white',
              backgroundColor: '#007bff',
              marginTop: '30px',
              marginBottom: '30px',
              textAlign: 'center',
            }}
          >
            + Add a class
          </button>
          <div style={{ width: '100%', margin: '0 auto' }}>
            <table style={{ width: '70%', borderCollapse: 'separate', margin: '0 auto', borderRadius: '83px' }}>
              <thead>
                <tr style={{ backgroundColor: '#eaeaeb', color: 'grey' }}>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Class Name</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Schedule & Code</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Active</th>
                </tr>
              </thead>
              <tbody>
                {classes.map((cls) => (
                  <tr key={cls.id} onClick={() => handleClassClick(cls.id)} style={{ cursor: 'pointer' }}>
                    <td style={{ color: 'grey', padding: '8px', border: '1px solid #ddd' }}>{cls.name}</td>
                    <td style={{ color: 'grey', padding: '8px', border: '1px solid #ddd' }}>
                      {cls.schedule} {cls.code}
                    </td>
                    <td style={{ color: 'grey', padding: '8px', border: '1px solid #ddd', textAlign: 'center' }}>
                      {cls.active ? 'Yes' : 'No'}
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent triggering row click
                          handleDeleteClass(cls.id);
                        }}
                        style={{
                          marginLeft: '24px',
                          color: 'red',
                          padding: '5px 10px',
                          borderRadius: '3px',
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {selectedClassId && (
            <StudentListModal
              classId={selectedClassId}
              isOpen={studentModalIsOpen}
              onClose={() => setStudentModalIsOpen(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherHomePage;
