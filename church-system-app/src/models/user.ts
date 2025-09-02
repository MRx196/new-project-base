import { Schema, model, Document } from 'mongoose';

interface IUser extends Document {
    fullName: string;
    dateOfBirth: Date;
    age: number;
    location: string;
    churchGroup: string;
}

const userSchema = new Schema<IUser>({
    fullName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    age: { type: Number, required: true },
    location: { type: String, required: true },
    churchGroup: { type: String, required: true },
});

const User = model<IUser>('User', userSchema);

export default User;