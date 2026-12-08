import mongoose from "mongoose";

export const connectMongoDB = async () => {
    
   try {
    const dbUrl = process.env.MONGO_URL;
    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB");
   } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exit(1);
   }
};