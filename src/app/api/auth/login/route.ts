import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import User from "@/lib/models/User";
import AuditLog from "@/lib/models/AuditLog";
import { comparePassword, generateToken, withApiHandler, errorResponse } from "@/lib/utils/api";

async function loginHandler(req: Request) {
  await connectToDatabase();

  const body = await req.json();
  const { email, password } = body;

  if (!email || !password) {
    return errorResponse("Email and password are required.", 400);
  }

  // Find user by email
  const user = await User.findOne({ email });
  if (!user) {
    return errorResponse("Invalid email or password credentials.", 401);
  }

  // Verify password hash match
  const isMatch = await comparePassword(password, user.passwordHash);
  if (!isMatch) {
    return errorResponse("Invalid email or password credentials.", 401);
  }

  // Generate JWT access tokens
  const token = generateToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  // Log to audit log database table
  await AuditLog.create({
    userId: user._id,
    userEmail: user.email,
    role: user.role,
    action: "USER_LOGIN",
    details: `User logged in from IP address. Status: Authorized.`,
    ipAddress: req.headers.get("x-forwarded-for") || "unknown",
  });

  // Set response and embed secure httpOnly cookies
  const response = NextResponse.json({
    success: true,
    message: "Login authorized",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });

  // Write cookie
  response.cookies.set({
    name: "session_token",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24, // 24 hours
    path: "/",
  });

  return response;
}

export const POST = withApiHandler(loginHandler);
export const DELETE = withApiHandler(async () => {
  // Logout endpoint clearing session cookies
  const response = NextResponse.json({
    success: true,
    message: "Session terminated",
  });

  response.cookies.delete("session_token");
  return response;
});
