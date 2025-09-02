import mongoose from "mongoose";
import configurations from "./config";

const ConnectToDatabase = async () => {
  try {
    await mongoose.connect(configurations?.env?.Database_Url);
    console.log("✅ Database Connected Successfully");
  } catch (error) {
    console.error("❌ Database Connection Error:", error);
    throw error;
  }
};

export default ConnectToDatabase;