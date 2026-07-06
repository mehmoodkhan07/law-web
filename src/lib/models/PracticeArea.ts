import mongoose, { Schema, Document } from "mongoose";

export interface IProcessStep {
  title: string;
  description: string;
}

export interface IFAQItem {
  question: string;
  answer: string;
}

export interface IPracticeArea extends Document {
  slug: string;
  title: string;
  description: string;
  icon: string; // Lucide icon identifier
  longDescription: string;
  processes: IProcessStep[];
  faqs: IFAQItem[];
  featured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const PracticeAreaSchema: Schema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
    longDescription: { type: String, required: true },
    processes: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
      },
    ],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.PracticeArea ||
  mongoose.model<IPracticeArea>("PracticeArea", PracticeAreaSchema);
