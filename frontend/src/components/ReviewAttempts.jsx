import React, { useEffect, useState } from 'react';
import { getAttempts } from '../api';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, BarChart } from 'lucide-react';

const ReviewAttempts = () => {
  const [attempts, setAttempts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAttempts().then(res => setAttempts(res.data));
  }, []);

  return (
    <div className="container">
      <button className="secondary" onClick={() => navigate('/')} style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
        Back to Quizzes
      </button>

      <h1>Attempt History</h1>
      
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.02)', textAlign: 'left' }}>
              <th style={{ padding: '1.5rem' }}>User</th>
              <th style={{ padding: '1.5rem' }}>Quiz ID</th>
              <th style={{ padding: '1.5rem' }}>Score</th>
              <th style={{ padding: '1.5rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {attempts.map(attempt => (
              <tr key={attempt.id} style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', background: 'rgba(99,102,241,0.1)', borderRadius: '8px' }}>
                      <User size={16} color="#818cf8" />
                    </div>
                    {attempt.user_name}
                  </div>
                </td>
                <td style={{ padding: '1.5rem', opacity: 0.7 }}>{attempt.quiz_title || `Quiz #${attempt.quiz_id}`}</td>
                <td style={{ padding: '1.5rem', fontWeight: 600, color: attempt.score >= 70 ? '#10b981' : '#f59e0b' }}>
                  {attempt.score}%
                </td>
                <td style={{ padding: '1.5rem' }}>
                  <div style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    padding: '0.25rem 0.75rem', 
                    background: attempt.score >= 70 ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                    color: attempt.score >= 70 ? '#10b981' : '#f59e0b',
                    borderRadius: '9999px',
                    fontSize: '0.8rem'
                  }}>
                    <BarChart size={12} />
                    {attempt.score >= 70 ? 'Passed' : 'Needs Review'}
                  </div>
                </td>
              </tr>
            ))}
            {attempts.length === 0 && (
              <tr>
                <td colSpan="4" style={{ padding: '3rem', textAlign: 'center', opacity: 0.5 }}>
                  No attempts recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReviewAttempts;
