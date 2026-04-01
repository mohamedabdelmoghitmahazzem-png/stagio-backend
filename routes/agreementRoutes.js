const express = require('express');
const router = express.Router();
const agreementController = require('../controllers/internshipAgreementController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// @route   POST /api/agreements
// @desc    Create a new internship agreement (Admin only)
router.post('/', protect, isAdmin, agreementController.createAgreement);

// @route   GET /api/agreements
// @desc    Get all internship agreements
router.get('/', protect, agreementController.getAgreements);

// @route   GET /api/agreements/:id/download
// @desc    Download an internship agreement as PDF
router.get('/:id/download', protect, agreementController.downloadAgreementPDF);

// @route   PUT /api/agreements/:id/validate
// @desc    Validate an internship agreement (Admin only)
router.put('/:id/validate', protect, isAdmin, agreementController.validateAgreement);

module.exports = router;
