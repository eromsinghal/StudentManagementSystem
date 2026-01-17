const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: Number, required: true, unique: true },
  email: { type: String, required: true },
  grade: { type: String, required: true },
  isPresent: { type: Boolean, default: false },
});

module.exports = mongoose.model("Student", studentSchema);
