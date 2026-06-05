// import "express" ;

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./Routes/authRoute"
import certificateRoutes from  "./Routes/certificateRoute"
const express = require("express");
const cors = require("cors");


const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoute");
const certificateRoutes = require("./Routes/certificateRoute");

connectDB();

const app = express();

app.use(express.json());
app.use(cors());


app.get("/", (req, res) => {
  res.send("API is running...");
});


app.use("/api/auth", authRoutes);

const PORT = 5000 || process.env.PORT;



mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("DB Connected");
    app.listen(5000, () => console.log("Server running on 5000"));
  })
  .catch(err => console.log(err));