import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "vanguard-super-secret-key-change-in-production";

// Hashing Helpers
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// JWT Helpers
export function generateToken(payload: { userId: string; email: string; role: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
}

export function generateRefreshToken(payload: { userId: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): { userId: string; email: string; role: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string; role: string };
  } catch {
    return null;
  }
}

// NoSQL Injection Sanitization
export function sanitizeInput<T>(input: T): T {
  if (typeof input !== "object" || input === null) {
    return input;
  }

  if (Array.isArray(input)) {
    return input.map((item) => sanitizeInput(item)) as unknown as T;
  }

  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    // Strip keys starting with $ to prevent NoSQL query injection
    if (!key.startsWith("$")) {
      sanitized[key] = sanitizeInput(value);
    }
  }
  return sanitized as T;
}

// In-Memory Rate Limiter Map for API routes
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function isRateLimited(ip: string, limit = 60, windowMs = 60 * 1000): boolean {
  const now = Date.now();
  const state = rateLimitMap.get(ip);

  if (!state) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return false;
  }

  if (now > state.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return false;
  }

  state.count += 1;
  if (state.count > limit) {
    return true;
  }

  return false;
}

// Standard API Error & Success Responses
export function successResponse(data: unknown, message = "Success", status = 200) {
  return NextResponse.json({ success: true, message, data }, { status });
}

export function errorResponse(message: string, status = 500, errors: unknown = null) {
  return NextResponse.json(
    { success: false, message, errors: errors || undefined },
    { status }
  );
}

// API Handler Wrapper for DB and Error Safety
export function withApiHandler(handler: (req: Request, ...args: unknown[]) => Promise<Response>) {
  return async (req: Request, ...args: unknown[]) => {
    try {
      // 1. Rate Limit Check (simulated or real ip)
      const ip = req.headers.get("x-forwarded-for") || "anonymous";
      if (isRateLimited(ip)) {
        return errorResponse("Too many requests. Please try again later.", 429);
      }
      
      return await handler(req, ...args);
    } catch (error: unknown) {
      console.error("API Error:", error);
      const msg = error instanceof Error ? error.message : "Internal Server Error";
      return errorResponse(msg, 500);
    }
  };
}
