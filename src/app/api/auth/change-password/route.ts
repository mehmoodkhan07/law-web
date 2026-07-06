import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import User from "@/lib/models/User";
import AuditLog from "@/lib/models/AuditLog";
import { comparePassword, hashPassword, withApiHandler, errorResponse, successResponse } from "@/lib/utils/api";

// Simple Edge-compatible cookie extraction helper
function getSessionToken(req: Request): string | null {
  const cookieHeader = req.headers.get("cookie") || "";
  const tokenCookie = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith("session_token="));
  
  return tokenCookie ? tokenCookie.split("=")[1] : null;
}

// Simple Base64URL decoder to extract user session inside API routes
function getSessionUser(token: string): { userId: string; email: string; role: string } | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "==".slice(0, (4 - (base64.length % 4)) % 4);
    const payloadJson = atob(padded);
    return JSON.parse(payloadJson);
  } catch {
    return null;
  }
}

async function changePasswordHandler(req: Request) {
  const token = getSessionToken(req);
  if (!token) {
    return errorResponse("Unauthorized session", 401);
  }

  const session = getSessionUser(token);
  if (!session) {
    return errorResponse("Invalid session token", 401);
  }

  await connectToDatabase();
  const body = await req.json();
  const { currentPassword, newPassword } = body;

  if (!currentPassword || !newPassword) {
    return errorResponse("Both current and new passwords are required.", 400);
  }

  if (newPassword.length < 8) {
    return errorResponse("New password must be at least 8 characters long.", 400);
  }

  // Find user in MongoDB
  const user = await User.findById(session.userId);
  if (!user) {
    return errorResponse("User account not found.", 404);
  }

  // Verify current password is correct
  const isMatch = await comparePassword(currentPassword, user.passwordHash);
  if (!isMatch) {
    return errorResponse("The current password you entered is incorrect.", 400);
  }

  // Hash new password and save
  const newHash = await hashPassword(newPassword);
  user.passwordHash = newHash;
  await user.save();

  // Log action to security logs
  await AuditLog.create({
    userId: user._id,
    userEmail: user.email,
    role: user.role,
    action: "PASSWORD_CHANGE",
    details: `User successfully changed account password.`,
    ipAddress: req.headers.get("x-forwarded-for") || "unknown",
  });

  return successResponse(null, "Password updated successfully");
}

export const POST = withApiHandler(changePasswordHandler);
