import { connectToDatabase } from "@/lib/db/mongodb";
import Appointment from "@/lib/models/Appointment";
import AuditLog from "@/lib/models/AuditLog";
import { successResponse, errorResponse, isRateLimited } from "@/lib/utils/api";

interface RouteContext {
  params: Promise<{ id: string }>;
}

// Inline safe handler — withApiHandler doesn't support context params, so we wrap manually
async function withSafeHandler(
  req: Request,
  handler: () => Promise<Response>
): Promise<Response> {
  try {
    const ip = req.headers.get("x-forwarded-for") || "anonymous";
    if (isRateLimited(ip)) {
      return errorResponse("Too many requests. Please try again later.", 429);
    }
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
    const { status, paymentStatus } = body;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return errorResponse("Appointment record not found", 404);
    }

    if (status) appointment.status = status;
    if (paymentStatus) appointment.paymentStatus = paymentStatus;
    await appointment.save();

    await AuditLog.create({
      userEmail: "admin@vanguard-law.com",
      role: "Admin",
      action: "APPOINTMENT_UPDATE",
      details: `Updated appointment ID ${id}. Status: ${status || "unchanged"}, Payment: ${paymentStatus || "unchanged"}.`,
      ipAddress: req.headers.get("x-forwarded-for") || "unknown",
    });

    return successResponse(appointment, "Appointment updated successfully");
  });
}

export async function DELETE(req: Request, context: RouteContext) {
  return withSafeHandler(req, async () => {
    await connectToDatabase();
    const { id } = await context.params;

    const deleted = await Appointment.findByIdAndDelete(id);
    if (!deleted) {
      return errorResponse("Appointment record not found", 404);
    }

    await AuditLog.create({
      userEmail: "admin@vanguard-law.com",
      role: "Admin",
      action: "APPOINTMENT_DELETE",
      details: `Deleted appointment record ID ${id} from database.`,
    });

    return successResponse(null, "Appointment deleted successfully");
  });
}
