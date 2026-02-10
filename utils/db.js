const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://127.0.0.1:27017/proyecto-basico-express-movies';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI); 
    console.log('MongoDB connected!');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

module.exports = { 
    connectDB };
