import mongoose, { Schema, Document } from "mongoose";

export interface IAppointment extends Document {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientId?: mongoose.Types.ObjectId;
  attorneyId?: mongoose.Types.ObjectId;
  practiceArea: string;
  date: Date;
  timeSlot: string;
  caseDescription: string;
  fileAttachmentUrl?: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Completed";
  paymentStatus: "Unpaid" | "Paid";
  amount: number;
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema: Schema = new Schema(
  {
    clientName: { type: String, required: true },
    clientEmail: { type: String, required: true, lowercase: true, trim: true },
    clientPhone: { type: String, required: true },
    clientId: { type: Schema.Types.ObjectId, ref: "User" },
    attorneyId: { type: Schema.Types.ObjectId, ref: "Attorney" },
    practiceArea: { type: String, required: true },
    date: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    caseDescription: { type: String, required: true },
    fileAttachmentUrl: { type: String },
    status: {
      type: String,
      required: true,
      enum: ["Pending", "Confirmed", "Cancelled", "Completed"],
      default: "Pending",
    },
    paymentStatus: {
      type: String,
      required: true,
      enum: ["Unpaid", "Paid"],
      default: "Unpaid",
    },
    amount: { type: Number, required: true, default: 250 },
  },
  { timestamps: true }
);

export default mongoose.models.Appointment ||
  mongoose.model<IAppointment>("Appointment", AppointmentSchema);
