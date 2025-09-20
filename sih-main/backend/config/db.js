import mongoose from 'mongoose';
const connectDB = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://karmanaroramca24s1_db_user:<db_password>@database.emdj4rn.mongodb.net/?retryWrites=true&w=majority&appName=database';
    console.log(MONGO_URI);
    const conn = await mongoose.connect(MONGO_URI);
  
    
    console.log(`✅ MongoDB connected successfully`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🌐 Host: ${conn.connection.host}`);
    
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;
