const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');

// Start a session
router.post('/session/start', sessionController.startSession);

// Query within a session
router.post('/session/:sessionId/query', sessionController.querySession);

// Generate a quiz
router.post('/quizzes/generate', sessionController.generateQuiz);

module.exports = router;
