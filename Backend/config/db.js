const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MongoDB_URI || process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MongoDB connection string is missing");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};

module.exports = connectDB;