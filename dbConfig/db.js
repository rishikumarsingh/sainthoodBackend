const mongoose = require('mongoose');

const dbconfiguration = async () => {
    try {
        const uri = process.env.MONGO_URI; // Read from .env
        await mongoose.connect(uri);
        console.log('✅ MongoDB connection established');
    } catch (error) {
        console.error('❌ Error connecting to MongoDB:', error.message);
    }
}

module.exports = dbconfiguration;
