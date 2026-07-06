import mongoose, { Schema, Document } from "mongoose";

export interface IComment {
  name: string;
  email: string;
  content: string;
  date: Date;
}

export interface IBlog extends Document {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorId?: mongoose.Types.ObjectId;
  authorName: string;
  authorImage?: string;
  coverImage: string;
  status: "Draft" | "Published";
  seoTitle?: string;
  seoDescription?: string;
  comments: IComment[];
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    category: { type: String, required: true, index: true },
    tags: [{ type: String }],
    authorId: { type: Schema.Types.ObjectId, ref: "User" },
    authorName: { type: String, required: true },
    authorImage: { type: String },
    coverImage: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ["Draft", "Published"],
      default: "Draft",
    },
    seoTitle: { type: String },
    seoDescription: { type: String },
    comments: [
      {
        name: { type: String, required: true },
        email: { type: String, required: true },
        content: { type: String, required: true },
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Blog || mongoose.model<IBlog>("Blog", BlogSchema);
