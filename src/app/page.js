'use client'
import Link from 'next/link';
import React, { useState } from 'react';



function SignUpPage() {
  //const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    role:''

  });
// look into below funct
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm(prevForm => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(form),
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log(data.message);
      if (form.role === 'teacher') {
        // router.push('/teachers/home'); // If using Next.js router
        window.location.href = '/teachers/home'; 
      } else if (form.role === 'student') {
        window.location.href = '/students/home'; 
      }
   
  } else {
      // Handle errors or unsuccessful sign-up attempts
      const errorText = await response.text();
      console.error('Signup failed:', errorText);
      alert('Signup failed: ' + errorText);
  }
    

    console.log('Form submitted:', form);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f7f7f7' }}>
      <div style={{ width: '300px', padding: '20px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0px 0px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              required
            />
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Username"
              style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              required
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              required
            />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              required
            />
            <select
  name="role"
  value={form.role}
  onChange={handleChange}
  required
>
  <option value="">Select Role</option>
  <option value="2tertteacher">Teacher</option>
  <option value="student">Student</option>
</select>
          </div>
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: '#fff', borderRadius: '5px', border: 'none', cursor: 'pointer' }}>
            Continue
          </button>
        </form>
 <p style={{ textAlign: 'center', marginTop: '20px' }}>Already have an account? <Link href="/signIn" style={{ color: '#007bff' }}>Sign in</Link></p>
      </div>
    </div>
  );
}

export default SignUpPage;
