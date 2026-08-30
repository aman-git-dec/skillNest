const mongoose = require('mongoose');

const enrollSchema = new mongoose.Schema({

    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },

    status: {
        type: String,
        enum: ['confirmed', 'cancelled', 'pending'],
        default: 'pending'
    },

    paymentStatus: {
        type: String,
        enum: ['paid', 'not_paid'],
        default: 'not_paid'
    },

    amount: { type: Number, required: true },

    enrollAt: { type: Date, default: Date.now }

}, { timestamps: true });

module.exports = mongoose.model('enroll', enrollSchema);