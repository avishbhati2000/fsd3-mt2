import mongoose from "mongoose";

const DATABASE_NAME = "CampusEventDB";

const connectDB = async () => {
  const { MONGO_URI } = process.env;

  if (!MONGO_URI) {
    throw new Error("MONGO_URI is not configured.");
  }

  await mongoose.connect(MONGO_URI, { dbName: DATABASE_NAME });
  console.log(`MongoDB connected to ${DATABASE_NAME}`);
};

export default connectDB;
