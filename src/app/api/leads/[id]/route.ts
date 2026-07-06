import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import ContactForm from "@/lib/models/ContactForm";
import AuditLog from "@/lib/models/AuditLog";
import { errorResponse, successResponse } from "@/lib/utils/api";

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function withSafeHandler(
  req: Request,
  handler: () => Promise<Response>
): Promise<Response> {
  try {
    return await handler();
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Internal Server Error";
    return errorResponse(msg, 500);
  }
}

export async function PATCH(req: Request, context: RouteContext) {
  return withSafeHandler(req, async () => {
    await connectToDatabase();
    const { id } = await context.params;
    const body = await req.json();
    const { status } = body;

    const lead = await ContactForm.findById(id);
    if (!lead) {
      return errorResponse("Lead record not found", 404);
    }

    if (status) lead.status = status;
    await lead.save();

    await AuditLog.create({
      userEmail: "admin@vanguard-law.com",
      role: "Admin",
      action: "LEAD_UPDATE",
      details: `Updated lead ID ${id} status to: ${status}.`,
    });

    return successResponse(lead, "Lead status updated successfully");
  });
}

export async function DELETE(req: Request, context: RouteContext) {
  return withSafeHandler(req, async () => {
    await connectToDatabase();
    const { id } = await context.params;

    const deleted = await ContactForm.findByIdAndDelete(id);
    if (!deleted) {
      return errorResponse("Lead record not found", 404);
    }

    await AuditLog.create({
      userEmail: "admin@vanguard-law.com",
      role: "Admin",
      action: "LEAD_DELETE",
      details: `Deleted lead record ID ${id} from database.`,
    });

    return successResponse(null, "Lead record deleted successfully");
  });
}
