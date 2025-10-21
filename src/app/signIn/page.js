'use client'
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function SignIn() {
  // ...
const router = useRouter();
  const [form, setForm] = useState({
    username: '',
    password: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  
  const authenticateUser = async (username, password) => {
    try {
      const response = await fetch('/api/signIn', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password }),

      });
      console.log('Response received', response);  // Check the fetch response
      console.log('Response status:', response.status); // Log status code
      console.log('Response headers:', response.headers);
      if (response.ok) {
        
        const data = await response.json();
   
        switch (data.role) {
          case 'teacher':
            router.push('/teachers/home');
            break;
          case 'student':
            router.push('/students/home');
            break;
          default:
            console.error('Unexpected role:', data.role);
            alert('Unexpected role detected, please contact support if this continues.');
            // Optionally, log out the user or redirect to a generic page
            router.push('/login'); // Redirect to login or error page
            break;
        }
      } else {
        // If the server responds with a non-200 HTTP status, handle errors.
        console.error('Login failed');
        alert('Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error. Please try again later.');
    }
  };
  


  const handleSubmit = (event) => {
    event.preventDefault();
    authenticateUser(form.username, form.password);
    console.log('Signing in with:', form); // Logging the form data for demonstration
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f7f7f7' }}>
      <div style={{ width: '300px', padding: '20px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Sign In</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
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
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
              required
            />
          </div>
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: '#fff', borderRadius: '5px', border: 'none', cursor: 'pointer' }}>
            Sign In
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '20px' }}>Don't have an account? <Link href="/" style={{ color: '#007bff' }}>Sign Up</Link></p>
      </div>
    </div>
  );
}

export default SignIn;
