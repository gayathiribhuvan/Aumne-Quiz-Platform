import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Trophy, Plus, Trash2 } from 'lucide-react';
import { getQuizzes, deleteQuiz } from '../api';

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = () => {
    getQuizzes().then(res => setQuizzes(res.data));
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this quiz? All related attempts will be lost.')) {
      try {
        await deleteQuiz(id);
        fetchQuizzes();
      } catch (err) {
        alert('Error deleting quiz');
      }
    }
  };

  return (
    <div className="container">
      <div className="nav">
        <h1>Quiz Academy</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="secondary" onClick={() => navigate('/attempts')}>
            <Trophy size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            My Attempts
          </button>
          <button onClick={() => navigate('/create')}>
            <Plus size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Create Quiz
          </button>
        </div>
      </div>

      <div className="grid">
        {quizzes.map(quiz => (
          <div key={quiz.id} className="glass-card quiz-card" onClick={() => navigate(`/quiz/${quiz.id}`)}>
            <div className="badge">Quiz #{quiz.id}</div>
            <h3 style={{ margin: '1rem 0' }}>{quiz.title}</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ opacity: 0.7, fontSize: '0.9rem' }}>Multiple Questions</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  className="secondary" 
                  onClick={(e) => handleDelete(e, quiz.id)}
                  style={{ padding: '0.5rem', borderRadius: '8px' }}
                >
                  <Trash2 size={16} color="#ef4444" />
                </button>
                <div style={{ padding: '0.5rem', background: 'rgba(99,102,241,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center' }}>
                  <Play size={20} color="#6366f1" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizList;
