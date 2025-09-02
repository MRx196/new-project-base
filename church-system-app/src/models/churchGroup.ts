import { Schema, model } from 'mongoose';

const churchGroupSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false,
    },
    members: [{
        type: Schema.Types.ObjectId,
        ref: 'Member',
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const ChurchGroup = model('ChurchGroup', churchGroupSchema);

export default ChurchGroup;