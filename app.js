// importing necessary modules
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Load environment variables from .env file
require("dotenv").config();
// Import routes
const userRoutes = require("./routes/userRoutes");
const goalRoutes = require("./routes/goalRoute");


// initilize express app
const app = express();
// define port
const port = process.env.PORT;
// mount middleware
app.use(cors());
app.use(express.json());

// mount routes
app.use("/api/auth", userRoutes);
app.use("/api/goals", goalRoutes);

// run/start the server and connect to database
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully");
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Error connecting to database:", error);
  }
};

start();

// gbadebowale004_db_user
// b77F0GwFoFbpnp6E
