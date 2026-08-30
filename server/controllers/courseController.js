const Course = require('../models/Course');

exports.getCourses = async (req, res) => {
    try {
        const filters = {};

        if (req.query.category) {
            filters.category = req.query.category;
        }

        if (req.query.search) {
            filters.title = {
                $regex: req.query.search,
                $options: 'i'
            };
        }

        const courses = await Course.find(filters)
            .populate('createdBy', 'name email');

        res.json(courses);
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate('createdBy', 'name email');

        if (!course) {
            return res.status(404).json({
                message: 'Course not found'
            });
        }

        res.json(course);
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

exports.createCourse = async (req, res) => {
    try {
        const {
            title,
            description,
            date,
            location,
            category,
            courseFee,
            image
        } = req.body;

        const course = await Course.create({
            title,
            description,
            date,
            location,
            category,
            courseFee: courseFee || 0,
            image: image || '',
            createdBy: req.user.id
        });

        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

exports.updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!course) {
            return res.status(404).json({
                message: 'Course not found'
            });
        }

        res.json(course);
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};

exports.deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: 'Course not found'
            });
        }

        res.json({
            message: 'Course deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};