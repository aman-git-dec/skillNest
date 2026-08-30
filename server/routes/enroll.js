const express = require('express');

const router = express.Router();

const {
    enrollCourse,
    confirmEnrollment,
    getMyEnrollments,
    cancelEnrollment
} = require('../controllers/enrollController');

const { protect, admin } = require('../middleware/auth');

router.post('/', protect, enrollCourse);

router.put('/:id/confirm', protect, admin, confirmEnrollment);

router.get('/my', protect, getMyEnrollments);

router.delete('/:id', protect, cancelEnrollment);

module.exports = router;