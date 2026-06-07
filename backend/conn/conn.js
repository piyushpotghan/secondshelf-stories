const mongoose = require("mongoose");

const conn = async () => {
  try {
    await mongoose.connect(process.env.URI);  // ✅ removed wrong quotes
    console.log("Connected to Database");
  } catch (error) {
    console.log("Database connection failed:", error);
  }
};

conn(); // ✅ call the function outside
