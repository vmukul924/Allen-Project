const mongoose = require('mongoose')
const schema = new mongoose.Schema({

    taskTittle: {
        type: String,
        required: true
    },
    taskDesc: {
        type: String,
        required: true
    },
    taskStatus: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
    date: {
        type: Date,
        required: true,
        default: Date.now
    },

    endDate: {
        type: Date,
        required: true
    }

})
const userModal = mongoose.model('userTask', schema)

module.exports = userModal