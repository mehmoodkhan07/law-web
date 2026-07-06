import mongoose, { Schema, Document } from "mongoose";

export interface IInvoiceItem {
  description: string;
  amount: number;
}

export interface IInvoice extends Document {
  appointmentId?: mongoose.Types.ObjectId;
  clientName: string;
  clientEmail: string;
  clientId?: mongoose.Types.ObjectId;
  caseTitle: string;
  invoiceNumber: string;
  items: IInvoiceItem[];
  totalAmount: number;
  status: "Unpaid" | "Paid" | "Void";
  dueDate: Date;
  pdfUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InvoiceSchema: Schema = new Schema(
  {
    appointmentId: { type: Schema.Types.ObjectId, ref: "Appointment" },
    clientName: { type: String, required: true },
    clientEmail: { type: String, required: true, lowercase: true, trim: true },
    clientId: { type: Schema.Types.ObjectId, ref: "User" },
    caseTitle: { type: String, required: true },
    invoiceNumber: { type: String, required: true, unique: true },
    items: [
      {
        description: { type: String, required: true },
        amount: { type: Number, required: true },
      },
    ],
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      required: true,
      enum: ["Unpaid", "Paid", "Void"],
      default: "Unpaid",
    },
    dueDate: { type: Date, required: true },
    pdfUrl: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Invoice || mongoose.model<IInvoice>("Invoice", InvoiceSchema);
