import React, { useState } from 'react';
import { createQuiz } from '../api';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';

const CreateQuiz = () => {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([{ text: '', answer: '' }]);
  const navigate = useNavigate();

  const handleAddQuestion = () => {
    setQuestions([...questions, { text: '', answer: '' }]);
  };

  const handleRemoveQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleQuestionChange = (index, field, value) => {
    const newQuestions = [...questions];
    newQuestions[index][field] = value;
    setQuestions(newQuestions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createQuiz({ title, questions });
      navigate('/');
    } catch (err) {
      alert('Error creating quiz: ' + err.response?.data?.detail || err.message);
    }
  };

  return (
    <div className="container">
      <button className="secondary" onClick={() => navigate('/')} style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
        Back to Dashboard
      </button>

      <div className="glass-card">
        <h2>Create New Quiz</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', opacity: 0.8 }}>Quiz Title</label>
            <input 
              type="text" 
              placeholder="e.g. Advanced JavaScript" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required 
            />
          </div>

          <h3>Questions</h3>
          {questions.map((q, index) => (
            <div key={index} style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span className="badge">Question #{index + 1}</span>
                {questions.length > 1 && (
                  <button type="button" className="secondary" onClick={() => handleRemoveQuestion(index)} style={{ padding: '0.5rem', borderRadius: '8px' }}>
                    <Trash2 size={16} color="#ef4444" />
                  </button>
                )}
              </div>
              <input 
                type="text" 
                placeholder="The question text..." 
                value={q.text} 
                onChange={(e) => handleQuestionChange(index, 'text', e.target.value)} 
                required 
              />
              <input 
                type="text" 
                placeholder="The correct answer..." 
                value={q.answer} 
                onChange={(e) => handleQuestionChange(index, 'answer', e.target.value)} 
                required 
              />
            </div>
          ))}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="secondary" onClick={handleAddQuestion} style={{ flex: 1 }}>
              <Plus size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Add Question
            </button>
            <button type="submit" style={{ flex: 1 }}>
              <Save size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Save Quiz
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateQuiz;
