import express from "express";

import {
    getStudents,
    addStudent,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

// GET ALL
router.get("/", getStudents);

// ADD
router.post("/add", addStudent);

// GET SINGLE
router.get("/view/:id", getStudentById);

// UPDATE
router.put("/update/:id", updateStudent);

// DELETE
router.delete("/delete/:id", deleteStudent);

export default router;