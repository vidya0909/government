const mongoose = require('mongoose');
const Scheme = require('./models/Scheme');

const sampleSchemes = [
    {
        name: "Pradhan Mantri Awas Yojana",
        description: "Housing for all in urban and rural areas.",
        minAge: 18,
        maxAge: 70,
        gender: "All",
        incomeLimit: 600000,
        category: "General",
        benefits: "Subsidies on home loans.",
        applicationLink: "https://pmaymis.gov.in/"
    },
    {
        name: "Sukanya Samriddhi Yojana",
        description: "Savings scheme for girl child education and marriage.",
        minAge: 0,
        maxAge: 10,
        gender: "Female",
        incomeLimit: 10000000,
        category: "General",
        benefits: "High interest rates and tax benefits.",
        applicationLink: "https://www.indiapost.gov.in/"
    },
    {
        name: "Atal Pension Yojana",
        description: "Pension scheme for unorganized sector workers.",
        minAge: 18,
        maxAge: 40,
        gender: "All",
        incomeLimit: 100000,
        category: "General",
        benefits: "Fixed pension after age 60.",
        applicationLink: "https://enps.nsdl.com/"
    },
    {
        name: "Beti Bachao Beti Padhao",
        description: "Ensuring survival, protection and education of the girl child.",
        minAge: 0,
        maxAge: 18,
        gender: "Female",
        incomeLimit: 500000,
        category: "General",
        benefits: "Educational support and social security.",
        applicationLink: "https://wcd.nic.in/"
    }
];

mongoose.connect('mongodb://127.0.0.1:27017/govt_schemes').then(async () => {
    console.log('MongoDB connected for seeding');
    await Scheme.deleteMany({});
    await Scheme.insertMany(sampleSchemes);
    console.log('Seeding completed');
    process.exit();
}).catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
});
