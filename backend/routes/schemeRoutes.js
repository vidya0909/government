const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');

// Get all schemes
router.get('/', async (req, res) => {
    try {
        const schemes = await Scheme.find();
        res.json(schemes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Check eligibility
router.post('/check', async (req, res) => {
    const { age, gender, income, category } = req.body;

    try {
        const eligibleSchemes = await Scheme.find({
            minAge: { $lte: age },
            maxAge: { $gte: age },
            $or: [
                { gender: 'All' },
                { gender: gender }
            ],
            incomeLimit: { $gte: income },
            $or: [
                { category: 'General' },
                { category: category }
            ]
        });
        res.json(eligibleSchemes);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
