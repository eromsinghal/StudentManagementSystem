const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

router.post("/", async (req, res) => {
  try {
    const { name, rollNo, email, grade } = req.body;
    if (!name || !rollNo || !email || !grade)
      return res.status(400).json({ msg: "All fields are required" });

    const existing = await Student.findOne({ rollNo });
    if (existing)
      return res.status(400).json({ msg: "Roll No already exists" });

    const student = new Student({ name, rollNo, email, grade });
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.put("/:id/attendance", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ msg: "Student not found" });

    student.isPresent = !student.isPresent;
    await student.save();
    res.json(student);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ msg: "Student deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
