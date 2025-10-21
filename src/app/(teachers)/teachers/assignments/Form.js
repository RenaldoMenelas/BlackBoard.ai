
import React from 'react'
import {useState} from "react";


const Form = ({selectedClassId}) => {

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    grade: '',
    date: '',
    time: '',
  });
//keeping track of change input values
//changing latest input value to be set value

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prevData) => ({
    ...prevData,
    [name]: value,
  }));
};

  const handleSubmit = async (e) => {
    e.preventDefault()
  console.log(formData)
    const { title, description, requirements, grade, date, time } = e.target;

    const formDataObj = {
      title: title.value,
      description: description.value,
      requirements: requirements.value,
      grade: parseInt(grade.value) ,
      date: date.value,
      time: time.value,
    };

    if (selectedClassId.length === 0) {
      alert('Please select at least one class');
      return 
      
    }
  
    const response = await fetch('/api/classes/${classId}/assignments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({...formDataObj, classId:selectedClassId }),
    });
    if (response.ok) {
      setFormData({
        title: '',
        description: '',
        requirements: '',
        grade: '',
        date: '',
        time: '',
      });
      const result = await response.json();
      console.log(result);
      alert('Assignment posted successfully!');
    } else {
      // Handle errors
      const errorText = await response.text(); // Get the response text which may contain the error message
      console.error(`Error ${response.status}: ${errorText}`);
      console.log(response)
      alert('An error occurred while posting the assignment.');
    }
    
  }


 
    return (
      <>
       <form style={{width:'100%'}} onSubmit={handleSubmit}>
      <h3>Post A Homework</h3>
      <label>
        <b>Homework Name</b>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          type="text"
          required
        />
      </label>
      <br />
      <label>
        <b>Homework tasks</b>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="6"
          cols="55"
          required
        />
      </label>
      <br />
      <label>
        <b>Homework requirements</b>
        <textarea
          name="requirements"
          value={formData.requirements}
          onChange={handleChange}
          rows="3"
          cols="45"
          required
        />
      </label>
      <br />
      <label>
        <b>Highest possible points</b>
        <input
          name="grade"
          value={formData.grade}
          onChange={handleChange}
          type="number"
          required
        />
      </label>
      <br />
      <label>
        <b>Due Date</b>
        <input
          name="date"
          value={formData.date}
          onChange={handleChange}
          type="date"
          required
        />
        <input
          name="time"
          value={formData.time}
          onChange={handleChange}
          type="time"
          required
        />
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
        </>
    )
}

export default Form
