const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
    owner: {
        type:mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    detect:{
        type : String,
        required:true
    }
});

const Image = mongoose.model('Image', imageSchema);
module.exports = Image