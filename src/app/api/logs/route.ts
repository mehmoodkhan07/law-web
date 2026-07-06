import { connectToDatabase } from "@/lib/db/mongodb";
import AuditLog from "@/lib/models/AuditLog";
import { withApiHandler, successResponse } from "@/lib/utils/api";

async function fetchAuditLogs() {
  await connectToDatabase();
  const logs = await AuditLog.find({}).sort({ timestamp: -1 }).limit(100);
  return successResponse(logs);
}

export const GET = withApiHandler(fetchAuditLogs);
