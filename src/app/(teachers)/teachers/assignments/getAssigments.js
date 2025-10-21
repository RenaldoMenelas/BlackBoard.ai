
'use client';
import React, { useState, useEffect } from 'react';
import Select from 'react-select';

export default function Assignments({ classes }) {
  const [selectedClass, setSelectedClass] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleClassSelect = (selectedOption) => {
    setSelectedClass(selectedOption);
  };

  // Fetch assignments based on the selected class ID
  useEffect(() => {
    if (selectedClass) {
      setIsLoading(true);
      fetch(`/api/classes/${selectedClass.id}/assignments`)
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then(data => {
          setAssignments(data);
          setIsLoading(false);
        })
        .catch(error => {
          console.error('Error fetching assignments:', error);
          setError(error.message);
          setIsLoading(false);
        });
    }
  }, [selectedClass]);

 

  return (
    <div>
   
      <div style={{ width: '50%', marginBottom: '20px' , marginRight:'32px'}}>
        <div style={{ width:'100%'}}>
          <Select
         placeholder={<div>Select Class...</div>}

          getOptionValue={option => option.id}
          getOptionLabel={option => option.name}
          options={classes}
          onChange={handleClassSelect}
          />
          </div>
      </div>
      {isLoading ? (
        <div>Loading...</div>
      ) : error ? (
        <div>Error: {error}</div>
      ) : (
        <div>
              <h2 style={{textAlign:'center'}}>Assignments</h2>
              <ul style={{display:'flex',flexDirection:'column'}}>
                {assignments.map((ass) => (
                  <li key={ass.id} style={{color:'grey', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px',maxWidth:'490px' }}>
                    <h5>{ass.title}</h5>
                    <p>{ass.description}</p>
                    <p>{ass.requirements }</p>
                  
                  </li>
                ))}
               </ul>
   
        </div>
      )}
    </div>
  );
}
