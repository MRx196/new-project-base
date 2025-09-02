import { Schema, model, Document } from 'mongoose';

interface IMember extends Document {
    fullName: string;
    dateOfBirth: Date;
    age: number;
    location: string;
    churchGroup: string;
    pictureUrl?: string;
}

const memberSchema = new Schema<IMember>({
    fullName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    age: { type: Number, required: true },
    location: { type: String, required: true },
    churchGroup: { type: String, required: true },
    pictureUrl: { type: String }
});

const Member = model<IMember>('Member', memberSchema);

export { Member, IMember };