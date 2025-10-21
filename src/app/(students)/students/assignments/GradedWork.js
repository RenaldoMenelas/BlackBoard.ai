'use client'
import React, { useEffect, useState, useCallback } from 'react';

const GradedWork = ({ assignment, studentWork, onUncertain, feedback }) => {
  const [gradeResult, setGradeResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasFetched, setHasFetched] = useState(false);

  const fetchData = useCallback(async () => {
    if (!studentWork) return;

    try {
      setLoading(true);
      setError(null);
      setHasFetched(true);

      const response = await fetch("/api/grade-submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ studentWork }),
      });

      const data = await response.json();

      // AI uncertain → trigger modal, but keep “grading in progress” message active until modal handled
      if (data.message === "Uncertain match — student confirmation required") {
        onUncertain?.(data.candidates);
        return; // ⛔ stop, but do NOT change gradeResult
      }

      if (response.ok) {
        setGradeResult(data.feedback); // show AI feedback only when done
      } else {
        setError(data.message || "Failed to grade submission");
      }

    } catch (err) {
      console.error("Error submitting:", err);
      setError("Something went wrong while grading.");
    } finally {
      setLoading(false);
    }
  }, [studentWork, onUncertain]);

  useEffect(() => {
    if (assignment && studentWork && !hasFetched) {
      fetchData();
    }
  }, [assignment, studentWork, hasFetched, fetchData]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px', color: 'grey' }}>
        Graded Work Feedback
      </h1>

      {loading && (
        <p style={{ fontSize: '16px', color: '#888' }}>
          Grading in progress...
        </p>
      )}

      {error && (
        <p style={{ fontSize: '16px', color: 'red' }}>
          {error}
        </p>
      )}

     {feedback && !loading && !error && (
        <div
          style={{
            maxWidth: '600px',
            padding: '20px',
            backgroundColor: '#f9f9f9',
            border: '1px solid #ddd',
            borderRadius: '8px',
            textAlign: 'left',
            lineHeight: '1.6',
            marginTop: '10px'
          }}
        >
          <p style={{ fontSize: '16px', color: '#333', whiteSpace: 'pre-wrap' }}>
            {feedback}
          </p>
        </div>
      )}
    </div>
  );
};

export default GradedWork;
