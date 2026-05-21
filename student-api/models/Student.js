import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    rollno: {
        type: Number,
        unique: true,
        required: true
    },

    course: String,

    age: {
        type: Number,
        min: 16
    },

    email: {
        type: String,
        required: true,
        match: /^\S+@\S+\.\S+$/
    },

    city: String

});

export default mongoose.model("Student", studentSchema);