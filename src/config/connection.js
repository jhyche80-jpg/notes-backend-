require('dotenv').config()
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('Connected to MongoDB Database:', mongoose.connection.name);
    } catch (error) {
        console.error("MongoDB connection error:", error);
    }

    mongoose.connection.on('error', (error) => {
        console.error('There is an error with MongoDB:', error);
    });
}

module.exports = connectDB;