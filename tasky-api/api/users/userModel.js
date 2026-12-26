import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const UserSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
    password: {type: String, required: true }
});

export default mongoose.model('User', UserSchema);