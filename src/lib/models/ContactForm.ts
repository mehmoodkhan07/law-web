import mongoose, { Schema, Document } from "mongoose";

export interface IContactForm extends Document {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: "New" | "Read" | "Responded";
  createdAt: Date;
  updatedAt: Date;
}

const ContactFormSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ["New", "Read", "Responded"],
      default: "New",
    },
  },
  { timestamps: true }
);

export default mongoose.models.ContactForm ||
  mongoose.model<IContactForm>("ContactForm", ContactFormSchema);
