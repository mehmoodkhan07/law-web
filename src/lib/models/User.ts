import mongoose, { Schema, Document } from "mongoose";

export type UserRole =
  | "SuperAdmin"
  | "ManagingPartner"
  | "Attorney"
  | "Paralegal"
  | "Receptionist"
  | "Marketing"
  | "Editor"
  | "Client";

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      required: true,
      enum: [
        "SuperAdmin",
        "ManagingPartner",
        "Attorney",
        "Paralegal",
        "Receptionist",
        "Marketing",
        "Editor",
        "Client",
      ],
      default: "Client",
    },
    phone: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
