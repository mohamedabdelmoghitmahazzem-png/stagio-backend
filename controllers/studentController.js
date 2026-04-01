const Student = require('../models/Student');

// Get student profile
exports.getStudentProfile = async (req, res) => {
    try {
        const student = await Student.findById(req.user._id).select('-password');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CREATE Profile and CV (Initial setup) - POST /api/students/profile
exports.createStudentProfile = async (req, res) => {
    try {
        const { university, wilaya, digital_cv, skills, phone, location } = req.body;
        const student = await Student.findById(req.user._id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        // Update fields for initial setup
        if (university) student.university = university;
        if (wilaya) student.wilaya = wilaya;
        if (skills) student.skills = skills;
        if (phone) student.phone = phone;
        if (location) student.location = location;
        
        // Initialize digital_cv
        if (digital_cv) {
            student.digital_cv = digital_cv;
        }

        const updatedStudent = await student.save();
        const studentResponse = updatedStudent.toObject();
        delete studentResponse.password;

        res.status(201).json({
            message: 'Profile and CV initialized successfully',
            student: studentResponse
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE Profile and CV (Combined) - PUT /api/students/profile
exports.updateStudentProfile = async (req, res) => {
    try {
        const { university, wilaya, digital_cv, skills, phone, location } = req.body;
        const student = await Student.findById(req.user._id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        // Update basic student fields
        if (university) student.university = university;
        if (wilaya) student.wilaya = wilaya;
        if (skills) student.skills = skills;
        if (phone) student.phone = phone;
        if (location) student.location = location;
        
        // Update digital_cv if provided
        if (digital_cv) {
            if (!student.digital_cv || typeof student.digital_cv === 'string') {
                student.digital_cv = { education: [], experience: [], projects: [] };
            }
            if (digital_cv.education) student.digital_cv.education = digital_cv.education;
            if (digital_cv.experience) student.digital_cv.experience = digital_cv.experience;
            if (digital_cv.projects) student.digital_cv.projects = digital_cv.projects;
        }

        const updatedStudent = await student.save();
        
        const studentResponse = updatedStudent.toObject();
        delete studentResponse.password;

        res.status(200).json({
            message: 'Profile updated successfully',
            student: studentResponse
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get a specific student profile by ID (for companies and admins)
exports.getStudentById = async (req, res) => {
    try {
        const { id } = req.body;
        if (!id) {
            return res.status(400).json({ message: 'Please provide student ID in body' });
        }
        const student = await Student.findById(id).select('-password');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
