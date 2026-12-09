const mongoose = require("mongoose");

const connectDB = async () => {
    const mongoUri = process.env.MongoDB_URI;
    if (!mongoUri) {
        throw new Error("MongoDB_URI environment variable is required");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
};

module.exports = connectDB;
