import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 30000,
})

/**
 * Start a new interview session.
 * @param {{ role: string, difficulty: string, num_questions: number }} params
 */
export const startSession = (params) =>
  api.post('/api/interview/session/start', params).then(r => r.data)

/**
 * Fetch the next question for the session.
 * @param {string} sessionId
 */
export const getQuestion = (sessionId) =>
  api.get('/api/interview/question', { params: { session_id: sessionId } }).then(r => r.data)

/**
 * Submit an answer and get AI evaluation.
 * @param {{ session_id: string, question_id: string, answer: string }} payload
 */
export const submitAnswer = (payload) =>
  api.post('/api/interview/answer', payload).then(r => r.data)

/**
 * Get the full results for a completed session.
 * @param {string} sessionId
 */
export const getResults = (sessionId) =>
  api.get('/api/interview/results', { params: { session_id: sessionId } }).then(r => r.data)

export default api
