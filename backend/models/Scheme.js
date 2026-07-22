const mongoose = require('mongoose');

const SchemeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    minAge: { type: Number, required: true },
    maxAge: { type: Number, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'All'], default: 'All' },
    incomeLimit: { type: Number, required: true },
    category: { type: String, default: 'General' },
    benefits: { type: String },
    applicationLink: { type: String }
});

module.exports = mongoose.model('Scheme', SchemeSchema);
