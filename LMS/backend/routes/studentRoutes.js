const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/', studentController.getAllStudents);
router.post('/', studentController.createStudent);
router.post('/enroll', studentController.enrollInCourse);
router.get('/:email', studentController.getStudentByEmail);

module.exports = router;
