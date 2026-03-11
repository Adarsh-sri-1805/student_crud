// Line 1
const express = require("express");

// Line 2
const mongoose = require("mongoose");

// Line 3
require("dotenv").config();

// Line 4
const app = express();

// Line 5
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Student CRUD API is running");
});
// ---------- MongoDB Connection ----------

// Line 10
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});


// ---------- Student Schema ----------

// Line 20
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    course: String,
    age: Number,
    enrolled: Boolean
});

// Line 28
const Student = mongoose.model("Student", studentSchema);


// ---------- CRUD ROUTES ----------

// CREATE student
// Line 34
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();
        res.json(savedStudent);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET all students
// Line 47
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET student by ID
// Line 59
app.get("/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// UPDATE student
// Line 71
app.put("/students/:id", async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedStudent);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// DELETE student
// Line 88
app.delete("/students/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ---------- Server ----------

// Line 101
const PORT = process.env.PORT || 5000;

// Line 103
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});