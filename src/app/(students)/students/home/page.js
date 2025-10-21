'use client';
import React, { useState, useEffect } from 'react';
import EnrollForm from './EnrollmentForm';

const Page = () => {
    const [classes, setClasses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchClasses = async () => {
        try {
            const response = await fetch('/api/student/classes', {
                method: 'GET',
                credentials: 'include',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`Error ${response.status}: ${errorData.message || 'Failed to fetch classes'}`);
            }

            const data = await response.json();
            setClasses(data);
        } catch (error) {
            setError(error.message);
            console.error("Fetch error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Fetch classes on initial load
    useEffect(() => {
        fetchClasses();
    }, []);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
      <>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#f7f7f7', width:'100%'}}>
          <header style={{ width: '100%', padding: '10px 0', textAlign: 'center', marginBottom: '55px' }}>
            Class Management Dashboard
          </header>
          <div style={{ width: '70%', margin: '0 auto' }}>
            {<EnrollForm refreshClasses={fetchClasses} />}

            <table style={{ width: '70%', borderCollapse: 'collapse', margin: '0 auto' }}>
              <thead>
                <tr style={{ backgroundColor: '#eaeaeb', color: 'grey' }}>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Class Name</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd' }}>Schedule</th>
                </tr>
              </thead>
              <tbody>
                {classes.map((cls) => (
                  <tr key={cls.id}>
                    <td style={{ color: 'grey', padding: '8px', border: '1px solid #ddd' }}>{cls.name}</td>
                    <td style={{ color: 'grey', padding: '8px', border: '1px solid #ddd' }}>{cls.schedule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
};

export default Page;
