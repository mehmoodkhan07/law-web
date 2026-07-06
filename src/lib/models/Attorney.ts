import mongoose, { Schema, Document } from "mongoose";

export interface IAttorney extends Document {
  name: string;
  userId?: mongoose.Types.ObjectId;
  title: string;
  email: string;
  phone?: string;
  linkedin?: string;
  image: string;
  bio: string;
  education: string[];
  experience: string[];
  awards: string[];
  admissions: string[];
  memberships: string[];
  languages: string[];
  practiceAreas: string[];
  rating: number;
  featured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const AttorneySchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    title: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String },
    linkedin: { type: String },
    image: { type: String, required: true },
    bio: { type: String, required: true },
    education: [{ type: String }],
    experience: [{ type: String }],
    awards: [{ type: String }],
    admissions: [{ type: String }],
    memberships: [{ type: String }],
    languages: [{ type: String }],
    practiceAreas: [{ type: String }], // references practice area IDs or strings
    rating: { type: Number, default: 5.0 },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Attorney || mongoose.model<IAttorney>("Attorney", AttorneySchema);
