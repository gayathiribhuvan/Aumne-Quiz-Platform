import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8001',
});

export const getQuizzes = () => api.get('/quizzes/');
export const getQuizQuestions = (id) => api.get(`/quizzes/${id}/questions`);
export const createQuiz = (data) => api.post('/quizzes/', data);
export const attemptQuiz = (id, data) => api.post(`/quizzes/${id}/attempt`, data);
export const deleteQuiz = (id) => api.delete(`/quizzes/${id}`);
export const getAttempts = () => api.get('/attempts/');

export default api;
