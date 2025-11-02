import mongoose from "mongoose";
import dotenv from "dotenv";
import Job from "../models/Job.js";  // path correct rakhna (models folder ke andar Job.js ho)

dotenv.config(); // .env file se MONGO_URI lega

const MONGO = process.env.MONGO_URI;

async function run() {
  try {
    await mongoose.connect(MONGO);
    console.log("✅ MongoDB Connected");

    const id = "69065610f1ea0d623e35b103"; // apna job _id yahan daal
    const updated = await Job.updateOne(
      { _id: id },
      { $set: { skills: ["frontend", "react", "tailwind"] } }
    );

    console.log("✅ Job Updated:", updated);
    await mongoose.disconnect();
    console.log("🔌 MongoDB Disconnected");
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

run();
