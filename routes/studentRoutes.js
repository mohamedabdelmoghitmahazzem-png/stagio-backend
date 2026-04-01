const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { protect, isStudent } = require('../middleware/authMiddleware');

// Get student profile and CV
router.get('/profile', protect, isStudent, studentController.getStudentProfile);

// INITIAL CREATE - Profile info + CV (All in one)
router.post('/profile', protect, isStudent, studentController.createStudentProfile);

// UPDATE EVERYTHING - Profile info + CV (All in one)
router.put('/profile', protect, isStudent, studentController.updateStudentProfile);

// GET a specific student by ID (for companies and admins)
router.post('/view', protect, studentController.getStudentById);

module.exports = router;
