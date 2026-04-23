import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuizQuestions, attemptQuiz } from '../api';
import { ArrowLeft, CheckCircle2, ChevronRight, Send } from 'lucide-react';

const TakeQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentStep, setCurrentStep] = useState(0); // 0: Name entry, 1: Quiz, 2: Result
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getQuizQuestions(id).then(res => {
      setQuestions(res.data);
      setAnswers(res.data.map(q => ({ question_id: q.id, answer: '' })));
      setLoading(false);
    }).catch(err => {
      alert('Error fetching quiz: ' + err.message);
      navigate('/');
    });
  }, [id, navigate]);

  const getSessionId = () => {
    let sid = localStorage.getItem('quiz_session_id');
    
    // Check if ID is 'poisoned' (literal 'null', too short, etc.)
    const isPoisoned = !sid || sid === 'null' || sid === 'undefined' || sid.length < 10;
    
    if (isPoisoned) {
      try {
        if (typeof crypto !== 'undefined' && crypto.randomUUID) {
          sid = crypto.randomUUID();
        } else {
          sid = Math.random().toString(36).substring(2) + Date.now().toString(36);
        }
      } catch (e) {
        sid = 'fallback-' + Math.random().toString(36).substring(2);
      }
      localStorage.setItem('quiz_session_id', sid);
    }
    return sid;
  };

  const handleAnswerChange = (val) => {
    const newAnswers = [...answers];
    newAnswers[currentStep - 1] = {
      question_id: questions[currentStep - 1].id,
      answer: val
    };
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentStep === 0 && !userName.trim()) return alert('Please enter your name');
    setError(null);
    setCurrentStep(currentStep + 1);
  };

  const handleSubmit = async () => {
    setError(null);
    try {
      const res = await attemptQuiz(id, {
        user_name: userName,
        quiz_id: parseInt(id),
        session_id: getSessionId(),
        answers: answers
      });
      setScore(res.data.score);
      setCurrentStep(-1); // Result view
    } catch (err) {
      console.error('Submission Error:', err.response?.data);
      const detail = err.response?.data?.detail;
      const errorMsg = typeof detail === 'object' 
        ? JSON.stringify(detail, null, 2) 
        : (detail || err.message);
      
      setError(errorMsg);
      // Still keep alert but the UI will show it better now
      alert('Cannot submit quiz:\n' + errorMsg);
    }
  };

  if (loading) return <div className="container"><h2>Loading...</h2></div>;

  if (currentStep === -1) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div className="glass-card" style={{ textAlign: 'center', maxWidth: '500px' }}>
          <CheckCircle2 size={64} color="#10b981" style={{ marginBottom: '1.5rem' }} />
          <h2>Quiz Completed!</h2>
          <p style={{ fontSize: '1.25rem', margin: '1rem 0' }}>Great job, <strong>{userName}</strong>!</p>
          <div style={{ fontSize: '3rem', fontWeight: 700, color: '#6366f1', margin: '2rem 0' }}>
            {score}%
          </div>
          <button onClick={() => navigate('/')} style={{ width: '100%' }}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <button className="secondary" onClick={() => navigate('/')} style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
        Exit Quiz
      </button>

      <div className="glass-card" style={{ maxWidth: '700px', margin: '0 auto' }}>
        {error && (
          <div className="error-banner" style={{ 
            backgroundColor: 'rgba(239, 68, 68, 0.2)', 
            border: '1px solid #ef4444', 
            color: '#fca5a5', 
            padding: '1rem', 
            borderRadius: '8px', 
            marginBottom: '1.5rem',
            fontSize: '0.9rem'
          }}>
            <strong>Submission Blocked:</strong> {error}
          </div>
        )}

        {currentStep === 0 ? (
          <div>
            <h2>Ready to start?</h2>
            <p style={{ opacity: 0.7, marginBottom: '2rem' }}>Please enter your name to begin the attempt.</p>
            <input 
              type="text" 
              placeholder="Your Full Name" 
              value={userName} 
              onChange={(e) => { setUserName(e.target.value); setError(null); }} 
              onKeyPress={(e) => e.key === 'Enter' && handleNext()}
            />
            <button onClick={handleNext} style={{ width: '100%', marginTop: '1rem' }}>
              Start Quiz
              <ChevronRight size={18} style={{ marginLeft: 8, verticalAlign: 'middle' }} />
            </button>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <span className="badge">Question {currentStep} of {questions.length}</span>
              <span style={{ opacity: 0.5 }}>{Math.round((currentStep / questions.length) * 100)}% Complete</span>
            </div>
            
            <h3 style={{ margin: '2rem 0', fontSize: '1.5rem', background: 'none', webkitTextFillColor: 'white' }}>
              {questions[currentStep - 1].text}
            </h3>

            <input 
              type="text" 
              placeholder="Type your answer here..." 
              value={answers[currentStep - 1]?.answer || ''} 
              onChange={(e) => { handleAnswerChange(e.target.value); setError(null); }}
              onKeyPress={(e) => e.key === 'Enter' && (currentStep === questions.length ? handleSubmit() : handleNext())}
              autoFocus
            />

            <div style={{ marginTop: '3rem' }}>
              {currentStep < questions.length ? (
                <button onClick={handleNext} style={{ width: '100' }}>
                  Next Question
                  <ChevronRight size={18} style={{ marginLeft: 8, verticalAlign: 'middle' }} />
                </button>
              ) : (
                <button onClick={handleSubmit} style={{ width: '100%', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
                  <Send size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
                  Submit Quiz
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TakeQuiz;
