'use client';
import { useEffect, useState } from 'react';
import FileUploader from './FileDropZone'
import GradedWork from './GradedWork'
import AssignmentChooser from './assignmentChooser'

const StudentAssignmentsPage = () => {
  const [feedback, setFeedback] = useState(null);

    const [candidates, setCandidates] = useState(null);
    const [extractedText, setExtractedText] = useState(null);
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`/api/student/assignments`, {
                method: 'GET',
                credentials: 'include', // Ensures cookies are included in the request
            });
                if (response.ok) {
                    const data = await response.json();
                    setAssignments(data);
                    console.log(data);
                } else {
                    throw new Error('Failed to fetch assignments');
                }
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
            
        };

        fetchData();
        
    }, []); // Add userId as a dependency
    const handleFileUpload = async (file) => {
      try {
        // Step 1: Extract text
        const response = await fetch('/api/extract-pdf-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/pdf' },
          body: file,
        });
    
        if (!response.ok) throw new Error("Failed to extract text from PDF");
    
        const data = await response.json();
        const text = data.text;
        setExtractedText(text);
    
        // Step 2: Send to AI for grading / matching
        const gradeRes = await fetch("/api/grade-submission", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ studentWork: text }),
        });
    
        const gradeData = await gradeRes.json();
        console.log("AI Response:", gradeData);
    
        // Step 3: React to AI outcome
        if (gradeData.message?.includes("Uncertain match")) {
          setCandidates(gradeData.candidates);
        } else if (gradeData.feedback) {
          setFeedback(gradeData.feedback); // 👈 display feedback in GradedWork
          setCandidates(null);
        } else {
          setFeedback("❌ Something unexpected happened: " + (gradeData.message || "Unknown error"));
        }
        
    
      } catch (error) {
        console.error("Error uploading or grading:", error);
      }
    };
    

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <>
             <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1 style={{ textAlign: 'center', color: 'grey', marginBottom: '30px' }}>Assignments</h1>
            <ul style={{ listStyleType: 'none', padding: 0,  display:'flex', flexDirection:'column', height:'315px', overflow:'auto'}}>
                    {assignments.map(assignment => (
                        <li
                            key={assignment.id}
                            style={{
                                backgroundColor: '',
                                padding: '15px',
                                marginBottom: '15px',
                                borderRadius: '2px',
                                borderBottom:'1px dashed black',
                            transition: 'transform 0.2s',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{borderBottom:'1px solid grey', fontSize: '18px', color: '#666' }}>{assignment.title}</span>
                            <span style={{ fontSize: '14px', color: '#888', fontStyle: 'italic' }}>{assignment.class_name}</span>
                        </div>
            
                        <p style={{fontSize: '16px', color: '#555', margin: '10px 0' }}>{assignment.description}</p>
                       <p style={{ fontSize: '16px', color: '#555', margin: '10px 0' }}> <b>Requirements:</b> <i>{assignment.requirements}</i> </p>
                        <div style={{ fontSize: '14px', color: '#666', textAlign: 'right' }}>
                            Due: {new Date(assignment.due_date).toLocaleDateString()}
                        </div>
                    </li>
                ))}
                </ul>
                <FileUploader FileUpload={handleFileUpload} />
                {extractedText && (
    <div> 
        <h2 >Extracted Text:</h2>
        <p style={{ lineHeight: '1.6', textAlign: 'left' }}>
            {extractedText}
        </p>
    </div>
)}
                <GradedWork onUncertain={(cands) => setCandidates(cands)} assignment={assignments} studentWork={extractedText} feedback={feedback} />
                <button
  onClick={async () => {
    try {
      const response = await fetch('/api/student/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignmentId: assignments[0]?.id, // or whichever assignment is selected
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Submission saved:", data);
        alert("✅ Work submitted successfully!");
      } else {
        alert("❌ Failed to submit work");
      }
    } catch (err) {
      console.error("Error submitting:", err);
    }
  }}
>
  Submit Work
                </button>
                <AssignmentChooser
  candidates={candidates}
  studentWork={extractedText}
  onSelect={async (assignment, studentWork) => {
    setCandidates(null);

    const res = await fetch("/api/grade-submission", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        chosenAssignmentId: assignment.id,
        studentWork,
      }),
    });

    const data = await res.json();
    if (res.ok && data.feedback) {
      setFeedback(data.feedback); // 👈 update feedback after user selects
    } else {
      setFeedback("❌ Error: " + (data.message || "Could not regrade"));
    }
  }}
/>
        </div>
        </>
    );
};

export default StudentAssignmentsPage;
