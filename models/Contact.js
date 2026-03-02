/**
 * Contact Model - MongoDB Schema for Contact Form Submissions
 * This model defines the structure for contact messages
 */

const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters long'],
        maxlength: [100, 'Name cannot exceed 100 characters']
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address']
    },

    subject: {
        type: String,
        required: [true, 'Subject is required'],
        trim: true,
        minlength: [5, 'Subject must be at least 5 characters long'],
        maxlength: [200, 'Subject cannot exceed 200 characters']
    },

    message: {
        type: String,
        required: [true, 'Message is required'],
        trim: true,
        minlength: [10, 'Message must be at least 10 characters long'],
        maxlength: [1000, 'Message cannot exceed 1000 characters']
    },

    // Status tracking
    status: {
        type: String,
        enum: {
            values: ['New', 'Read', 'Replied', 'Closed'],
            message: 'Invalid status'
        },
        default: 'New'
    },

    // Reference number for tracking
    reference: {
        type: String,
        unique: true
    },

    // System Information
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Index for efficient queries
contactSchema.index({ email: 1, createdAt: -1 });
contactSchema.index({ status: 1, isActive: 1 });

// Pre-save middleware to generate reference number
contactSchema.pre('save', function(next) {
    if (this.isNew && !this.reference) {
        this.reference = `CONTACT-${Date.now()}`;
    }
    next();
});

const Contact = mongoose.model('Contact', contactSchema);

module.exports = Contact;
