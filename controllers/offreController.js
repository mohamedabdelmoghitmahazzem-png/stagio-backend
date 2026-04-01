const Offre = require('../models/Offre');
require('../models/Company'); // Required for populate('company')

// Create a new internship offer
exports.createOffre = async (req, res) => {
    try {
        const newOffre = new Offre(req.body);
        const savedOffre = await newOffre.save();
        res.status(201).json(savedOffre);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all internship offers with optional filtering via body
exports.getAllOffres = async (req, res) => {
    try {
        const { wilaya, internshipType } = req.body;
        let query = {};

        // Filter by wilaya (case-insensitive partial match)
        if (wilaya) {
            query.wilaya = { $regex: new RegExp(wilaya, 'i') };
        }

        // Filter by internshipType (exact match)
        if (internshipType) {
            query.internshipType = internshipType;
        }

        const offres = await Offre.find(query).populate('company');
        res.status(200).json(offres);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single internship offer by ID
exports.getOffreById = async (req, res) => {
    try {
        const offre = await Offre.findById(req.params.id).populate('company');
        if (!offre) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        res.status(200).json(offre);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update an internship offer
exports.updateOffre = async (req, res) => {
    try {
        const updatedOffre = await Offre.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('company');
        
        if (!updatedOffre) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        res.status(200).json(updatedOffre);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete an internship offer
exports.deleteOffre = async (req, res) => {
    try {
        const deletedOffre = await Offre.findByIdAndDelete(req.params.id);
        if (!deletedOffre) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        res.status(200).json({ message: 'Offer successfully deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
