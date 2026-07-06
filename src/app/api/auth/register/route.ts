import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import User from "@/lib/models/User";
import { hashPassword, withApiHandler, errorResponse, successResponse } from "@/lib/utils/api";

async function registerHandler(req: Request) {
  await connectToDatabase();

  const body = await req.json();
  const { name, email, password, role = "Client" } = body;

  if (!name || !email || !password) {
    return errorResponse("All fields (name, email, password) are required.", 400);
  }

  // Check if email already registered
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return errorResponse("An account with this email address already exists.", 400);
  }

  // Hash password
  const passwordHash = await hashPassword(password);

  // Create new user in MongoDB
  const newUser = await User.create({
    name,
    email,
    passwordHash,
    role,
  });

  // Exclude password in response
  const userResponse = {
    id: newUser._id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
  };

  return successResponse(userResponse, "Account registered successfully", 201);
}

export const POST = withApiHandler(registerHandler);
