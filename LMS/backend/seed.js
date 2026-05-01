const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('./models/Course');
const Student = require('./models/Student');

dotenv.config();

const courses = [
    {
        title: "Full Stack Web Development",
        description: "Master React, Node.js, and MongoDB from scratch.",
        instructor: "Sarah Johnson",
        duration: "12 Weeks",
        price: 99.99,
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Data Science & Machine Learning",
        description: "Learn Python, Pandas, and Scikit-Learn for data analysis.",
        instructor: "David Miller",
        duration: "10 Weeks",
        price: 129.99,
        thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "UI/UX Design Masterclass",
        description: "Create stunning user interfaces with Figma and Adobe XD.",
        instructor: "Emily Chen",
        duration: "8 Weeks",
        price: 79.99,
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for seeding...');

        await Course.deleteMany({});
        await Student.deleteMany({});

        await Course.insertMany(courses);
        console.log('Database Seeded!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
