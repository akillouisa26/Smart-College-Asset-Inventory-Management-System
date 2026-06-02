const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({

    assetName: {
        type: String,
        required: true,
    },

    category: {
        type: String,
        required: true,
    },

    quantity: {
        type: Number,
        required: true,
    },

    status: {
        type: String,
        default: 'Available',
    },

});

module.exports = mongoose.model('Asset', assetSchema);