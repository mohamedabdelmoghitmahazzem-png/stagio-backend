const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { protect, isStudent, isAdmin, isCompany } = require('../middleware/authMiddleware');

// @route   POST /api/applications
// @desc    Apply to an offer
router.post('/', protect, isStudent, applicationController.applyToOffre);

// @route   GET /api/applications
// @desc    Get all applications
router.get('/', protect, applicationController.getApplications);

// @route   GET /api/applications/my
// @desc    Get current student's applications
router.get('/my', protect, isStudent, applicationController.getMyApplications);

// @route   GET /api/applications/:id
// @desc    Get application by ID
router.get('/:id', protect, applicationController.getApplicationById);

// @route   PUT /api/applications/:id/status
// @desc    Update application status
router.put('/:id/status', protect, applicationController.updateApplicationStatus);

module.exports = router;
