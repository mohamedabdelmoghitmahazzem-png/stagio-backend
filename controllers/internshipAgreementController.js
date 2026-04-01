const InternshipAgreement = require('../models/InternshipAgreement');
const Application = require('../models/Application');
const Student = require('../models/Student');
const Company = require('../models/Company');
const Offre = require('../models/Offre');
const { generateConventionPDF } = require('../utils/pdfGenerator');

// @desc    Create a new internship agreement for an accepted application
// @route   POST /api/agreements
// @access  Private/Admin
exports.createAgreement = async (req, res) => {
    try {
        const { applicationId, startDate, endDate } = req.body;

        const application = await Application.findById(applicationId);
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        if (application.status !== 'accepted') {
            return res.status(400).json({ message: 'Application must be accepted before creating an agreement' });
        }

        const newAgreement = new InternshipAgreement({
            application: applicationId,
            startDate,
            endDate,
            validated: false
        });

        const savedAgreement = await newAgreement.save();
        res.status(201).json(savedAgreement);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all internship agreements
// @route   GET /api/agreements
// @access  Private
exports.getAgreements = async (req, res) => {
    try {
        let query = {};
        
        // If student, find agreements for their applications
        if (req.user.role === 'student') {
            const studentApplications = await Application.find({ student: req.user._id }).select('_id');
            const applicationIds = studentApplications.map(a => a._id);
            query.application = { $in: applicationIds };
        }

        const agreements = await InternshipAgreement.find(query)
            .populate({
                path: 'application',
                populate: [
                    { path: 'student', select: 'fullname email' },
                    { path: 'offre', populate: { path: 'company', select: 'fullname' } }
                ]
            });

        res.status(200).json(agreements);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Download an internship agreement as PDF
// @route   GET /api/agreements/:id/download
// @access  Private
exports.downloadAgreementPDF = async (req, res) => {
    try {
        const agreement = await InternshipAgreement.findById(req.params.id)
            .populate({
                path: 'application',
                populate: [
                    { path: 'student', select: 'fullname email' },
                    { path: 'offre', populate: { path: 'company', select: 'fullname' } }
                ]
            });

        if (!agreement) {
            return res.status(404).json({ message: 'Agreement not found' });
        }

        if (!agreement.validated) {
            return res.status(400).json({ message: 'Agreement must be validated by administration before download' });
        }

        // Set response headers
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=convention_${agreement._id}.pdf`);

        // Generate and stream PDF
        generateConventionPDF(agreement, res);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Validate an internship agreement
// @route   PUT /api/agreements/:id/validate
// @access  Private/Admin
exports.validateAgreement = async (req, res) => {
    try {
        const agreement = await InternshipAgreement.findById(req.params.id);
        if (!agreement) {
            return res.status(404).json({ message: 'Agreement not found' });
        }

        agreement.validated = true;
        const updatedAgreement = await agreement.save();

        res.status(200).json(updatedAgreement);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
