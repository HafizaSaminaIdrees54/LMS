const Student = require('../models/Student');
const Course = require('../models/Course');

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('enrolledCourses', 'title instructor');
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createStudent = async (req, res) => {
    const { name, email } = req.body;
    try {
        const newStudent = new Student({ name, email });
        await newStudent.save();
        res.status(201).json(newStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.enrollInCourse = async (req, res) => {
    const { studentId, courseId } = req.body;
    try {
        const student = await Student.findById(studentId);
        const course = await Course.findById(courseId);

        if (!student || !course) {
            return res.status(404).json({ message: 'Student or Course not found' });
        }

        // Check if already enrolled
        if (student.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }

        student.enrolledCourses.push(courseId);
        course.enrolledStudents.push(studentId);

        await student.save();
        await course.save();

        res.status(200).json({ message: 'Successfully enrolled', student, course });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getStudentByEmail = async (req, res) => {
    try {
        const student = await Student.findOne({ email: req.params.email }).populate('enrolledCourses');
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
