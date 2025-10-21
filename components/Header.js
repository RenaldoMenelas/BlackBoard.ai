'use client'
import { PiReadCvLogoDuotone } from "react-icons/pi";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const Header = () => {
  const [role ,setRole] = useState('')
  useEffect(() => {

    const fetchRole = async () => {
      const res = await fetch('/api/user');
      const data = await res.json();
      setRole(data.role); // "teacher" or "student"
    };
    fetchRole();
  }, []);

  const router = useRouter();
  const handleSignOut = async() => {
    try {
      // Make a POST request to the logout endpoint
      await fetch('/api/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Redirect to the login page
      router.push('/signIn');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };
    return (
        <header>
        <span style={{ display:'flex', alignItems:'center'}}><PiReadCvLogoDuotone fontSize="20px"/>Grader_Ai</span>
       
      <ul>
        {role === 'student' && (
          <>
            <li onClick={() => router.push('/students/home')}>Home</li>
            <li onClick={() => router.push('/students/assignments')}>Assignments</li>
            <li onClick={() => router.push('/students/grades')}>Grades</li>
          </>
        )}

        {role === 'teacher' && (
          <>
            <li onClick={() => router.push('/teachers/home')}>Home</li>
              <li onClick={() => router.push('/teachers/submissions')}>Submissions</li>
              <li onClick={() => router.push('/teachers/assignments')}>Assignments</li>
            <li onClick={() => router.push('/teachers/students')}>Students</li>
          </>
        )}

        <li style={{ margin: '0 10px', cursor: 'pointer', color: 'red' }} onClick={handleSignOut}>Sign Out</li>
      </ul>
      </header>
    )
}

export default Header
