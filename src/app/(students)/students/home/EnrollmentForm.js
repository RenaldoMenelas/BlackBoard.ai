import React, { useState } from 'react';

const EnrollForm = ({ refreshClasses }) => {
    const [code, setCode] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        const response = await fetch('/api/enrollments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code })
        });

        const data = await response.json();
        setMessage(data.message);

        if (response.ok) {
            console.log('Enrollment successful');
            refreshClasses(); // Refresh classes list in parent component
            setCode(''); // Clear input field
        } else {
            console.error('Failed to enroll');
        }
    };

    return (
        <div style={{ maxWidth: '390px', marginLeft: '14px' }}>
            <form style={{ marginBottom: '13px' }} onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter enrollment code"
                    required
                    style={{ width: '100%', padding: '8px', margin: '10px 0' }}
                />
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
                    Enroll
                </button>
                {message && <p>{message}</p>}
            </form>
        </div>
    );
};

export default EnrollForm;
