import mongoose from "mongoose";

const MONGO_URL = "mongodb://devwrite:devWrite%40123@10.9.47.73:10059/node-demo?retryWrites=true&loadBalanced=false&connectTimeoutMS=10000&authSource=admin&authMechanism=SCRAM-SHA-1";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ MongoDB connected to local server");
  } catch (err: any) {
    console.error("❌ MongoDB connection error:", err.message);
  }
};

export default connectDB;
