const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  certificateId: String,
  recipientName:String,
  courseName:String,
  issueDate: Date,
  location: String,
  description: String,
});

module.exports = mongoose.model("certificate", certificateSchema);