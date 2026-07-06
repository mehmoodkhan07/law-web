import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/db/mongodb";
import Appointment from "@/lib/models/Appointment";
import AuditLog from "@/lib/models/AuditLog";
import { withApiHandler, successResponse, errorResponse } from "@/lib/utils/api";

const appointmentSchema = z.object({
  clientName: z.string().min(2, "Name must be at least 2 characters"),
  clientEmail: z.string().email("Invalid email address"),
  clientPhone: z.string().min(5, "Invalid phone number"),
  practiceArea: z.string().min(1, "Please select a practice area"),
  attorneyId: z.string().optional().nullable(),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date format"),
  timeSlot: z.string().min(1, "Please select a time slot"),
  caseDescription: z.string().min(10, "Case description must be at least 10 characters"),
  fileAttachmentUrl: z.string().optional(),
});

async function createAppointment(req: Request) {
  await connectToDatabase();

  const body = await req.json();
  const validation = appointmentSchema.safeParse(body);

  if (!validation.success) {
    return errorResponse("Validation error", 400, validation.error.flatten().fieldErrors);
  }

  const {
    clientName,
    clientEmail,
    clientPhone,
    practiceArea,
    attorneyId,
    date,
    timeSlot,
    caseDescription,
    fileAttachmentUrl,
  } = validation.data;

  // Create the appointment record
  const appointment = await Appointment.create({
    clientName,
    clientEmail,
    clientPhone,
    practiceArea,
    attorneyId: attorneyId || undefined,
    date: new Date(date),
    timeSlot,
    caseDescription,
    fileAttachmentUrl,
    status: "Pending",
    paymentStatus: "Unpaid",
    amount: 250, // Flat Consultation retainer
  });

  // Log to Audit Log for security audit trail compliance
  await AuditLog.create({
    userId: undefined,
    userEmail: clientEmail,
    role: "Client",
    action: "APPOINTMENT_CREATE",
    details: `Intake appointment scheduled by client for ${date} at ${timeSlot} in ${practiceArea}. Retainer: $250.`,
    ipAddress: req.headers.get("x-forwarded-for") || "unknown",
  });

  return successResponse(appointment, "Consultation scheduled successfully", 201);
}

export const POST = withApiHandler(createAppointment);
export const GET = withApiHandler(async () => {
  await connectToDatabase();
  const list = await Appointment.find({}).sort({ createdAt: -1 });
  return successResponse(list);
});
