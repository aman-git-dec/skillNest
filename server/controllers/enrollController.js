const Enroll = require('../models/Enroll');
const Course = require('../models/Course');

exports.enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.body;

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                message: 'Course not found'
            });
        }

        const existingEnroll = await Enroll.findOne({
            userId: req.user.id,
            courseId
        });

        if (existingEnroll && existingEnroll.status !== 'cancelled') {
            return res.status(400).json({
                message: 'Already enrolled or pending'
            });
        }

        const enroll = await Enroll.create({
            userId: req.user.id,
            courseId,
            status: 'pending',
            paymentStatus: 'not_paid',
            amount: course.courseFee
        });

        res.status(201).json({
            message: 'Enroll request submitted',
            enroll
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


exports.confirmEnrollment = async (req, res) => {
    try {
        const { paymentStatus } = req.body;

        const enroll = await Enroll.findById(req.params.id)
            .populate('userId')
            .populate('courseId');

        if (!enroll) {
            return res.status(404).json({
                message: 'Enroll not found'
            });
        }

        if (enroll.status === 'confirmed') {
            return res.status(400).json({
                message: 'Enroll is already confirmed'
            });
        }

        if (enroll.status === 'cancelled') {
            return res.status(400).json({
                message: 'Cancelled enrollment cannot be confirmed'
            });
        }

        if (paymentStatus !== 'paid') {
            return res.status(400).json({
                message: 'Enrollment can only be confirmed after payment is marked as paid'
            });
        }

        enroll.status = 'confirmed';
        enroll.paymentStatus = 'paid';

        await enroll.save();

        res.json({
            message: 'Enroll confirmed successfully',
            enroll
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


exports.getMyEnrollments = async (req, res) => {
    try {
        const enrolls = req.user.role === 'admin'
            ? await Enroll.find()
                .populate('courseId')
                .populate('userId', 'name email')
                .sort({ createdAt: -1 })
            : await Enroll.find({
                userId: req.user.id
            })
                .populate('courseId')
                .sort({ createdAt: -1 });

        res.json(enrolls);

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


exports.cancelEnrollment = async (req, res) => {
    try {
        const enroll = await Enroll.findById(req.params.id);

        if (!enroll) {
            return res.status(404).json({
                message: 'Enroll not found'
            });
        }

        if (
            enroll.userId.toString() !== req.user.id &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                message: 'Not authorized'
            });
        }

        if (enroll.status === 'cancelled') {
            return res.status(400).json({
                message: 'Already cancelled'
            });
        }

        enroll.status = 'cancelled';

        await enroll.save();

        res.json({
            message: 'Enroll cancelled successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};