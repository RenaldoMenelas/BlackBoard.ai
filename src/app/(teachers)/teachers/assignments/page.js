'use client'
import React from 'react'
import Form from './Form'
import Select from 'react-select'
import { useState, useEffect } from 'react'
import GetAssignments from './getAssigments'
export default function Assignments() {

  const [classes, setClasses] = useState([]);
  const [selectedClasses, setSelectedClasses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect(() => {
    fetch('/api/classes')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
       return response.json();
      })
      .then(data => {
        setClasses(data);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Error fetching classes:', error);
        setError(error.message);
        setIsLoading(false);
      });
  }, []);


  const handleClassSelect = (selectedOptions) => {
    const selectedClassIds = selectedOptions ? selectedOptions.map(option => option.id) : [];
    setSelectedClasses(selectedClassIds);
    console.log(selectedClassIds)
  };

  const handleAssignmentCreated = (newAssignment) => {
    console.log('Assignment created:', newAssignment);
    //router.push(`/classes/${selectedClassId}`);
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  

  return (
    <>
      <section style = {{ width:'100%', backgroundColor: '#f7f7f7',
      height:'100vh'
      }}>
        <div style={{ display:'flex',margin:'auto'}}>
          <div style={{ width: '50%' }}>
            <div style={{}}>
        <Select
        placeholder={<div>Select Class...</div>}
          isMulti
          getOptionValue={classes => classes.id}
          getOptionLabel={classes => classes.name}
          options={classes}
          onChange={handleClassSelect}
          >
          </Select>
          </div>
            <Form  selectedClassId={selectedClasses} onAssignmentCreated={handleAssignmentCreated} />
      
          </div>
      
            <GetAssignments classes={classes} />

        </div>
    
        </section>
     </> 
    
  )
}