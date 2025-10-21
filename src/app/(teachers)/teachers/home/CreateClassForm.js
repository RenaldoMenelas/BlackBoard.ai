import React, { useState } from 'react';

function CreateClassForm({ isOpen, onClose, onClassCreated }) {
  const [formData, setFormData] = useState({
    name: '',
    schedule: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log('Submitting', formData);
  
    try {
      const response = await fetch('/api/classes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
  
      if (response.ok) {
        const result = await response.json();
        console.log('Class created:', result); // Inspect result to confirm data structure
  
        // Construct new class data with fallback values and include the generated code
        const newClassData = {
          id: result.id || Date.now(), // Temporary ID if missing
          name: result.name || formData.name,
          schedule: result.schedule || formData.schedule,
          code: result.code || '', // Include the generated code
          active: result.active !== undefined ? result.active : true, // Default to active
        };
  
        onClassCreated(newClassData); // Pass complete data to update the UI
  
        setFormData({ name: '', schedule: '' });
        onClose();
      } else {
        const errorData = await response.json();
        alert(`Failed to create class: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Failed to submit form:', error);
      alert('Failed to create class due to network error.');
    }
  };
  
  if (!isOpen) return null;

  return (
    <div style={{ padding: '20px', backgroundColor: '#f7f7f7', maxWidth: '500px', margin: 'auto' }}>
      <button onClick={onClose}>X</button>
      <h2>Create a New Class</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="name">Class Name:</label><br />
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '5px 0' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="schedule">Schedule:</label><br />
          <input
            type="text"
            id="schedule"
            name="schedule"
            value={formData.schedule}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', margin: '5px 0' }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
          }}
        >
          Create Class
        </button>
      </form>
    </div>
  );
}

export default CreateClassForm;
