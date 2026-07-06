import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import ContactForm from "@/lib/models/ContactForm";
import AuditLog from "@/lib/models/AuditLog";
import { withApiHandler, successResponse, errorResponse } from "@/lib/utils/api";

async function getLeadsHandler(req: Request) {
  await connectToDatabase();
  // Fetch all leads sorted by most recent
  const leads = await ContactForm.find({}).sort({ createdAt: -1 });
  return successResponse(leads, "Leads retrieved successfully");
}

export const GET = withApiHandler(getLeadsHandler);
