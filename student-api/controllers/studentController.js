import Student from "../models/Student.js";

// GET ALL STUDENTS
export const getStudents = async (req, res) => {

    const search = req.query.search || "";

    const students = await Student.find({
        $or: [
            { name: { $regex: search, $options: "i" } },
            { course: { $regex: search, $options: "i" } },
            { city: { $regex: search, $options: "i" } }
        ]
    });

    res.json(students);
};

// ADD STUDENT
export const addStudent = async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json({
            message: "Student Added",
            student
        });

    } catch (error) {

        res.status(400).json({
            error: error.message
        });
    }
};

// VIEW SINGLE STUDENT
export const getStudentById = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        res.json(student);

    } catch (error) {

        res.status(404).json({
            error: "Student Not Found"
        });
    }
};

// UPDATE STUDENT
export const updateStudent = async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Student Updated",
            student
        });

    } catch (error) {

        res.status(400).json({
            error: error.message
        });
    }
};

// DELETE STUDENT
export const deleteStudent = async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student Deleted"
        });

    } catch (error) {

        res.status(400).json({
            error: error.message
        });
    }
};