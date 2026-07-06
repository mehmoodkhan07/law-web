import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import Blog from "@/lib/models/Blog";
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

    const blog = await Blog.findById(id);
    if (!blog) {
      return errorResponse("Blog post not found", 404);
    }

    const fields = ["title", "content", "excerpt", "category", "tags", "coverImage", "status", "authorName"];
    fields.forEach((field) => {
      if (body[field] !== undefined) {
        blog[field] = body[field];
      }
    });

    // Re-generate slug if title changed
    if (body.title) {
      blog.slug = body.title
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
    }

    await blog.save();

    await AuditLog.create({
      userEmail: "admin@vanguard-law.com",
      role: "Admin",
      action: "BLOG_UPDATE",
      details: `Updated blog post ID ${id}.`,
    });

    return successResponse(blog, "Blog post updated successfully");
  });
}

export async function DELETE(req: Request, context: RouteContext) {
  return withSafeHandler(req, async () => {
    await connectToDatabase();
    const { id } = await context.params;

    const deleted = await Blog.findByIdAndDelete(id);
    if (!deleted) {
      return errorResponse("Blog post not found", 404);
    }

    await AuditLog.create({
      userEmail: "admin@vanguard-law.com",
      role: "Admin",
      action: "BLOG_DELETE",
      details: `Deleted blog post ID ${id} from database.`,
    });

    return successResponse(null, "Blog post deleted successfully");
  });
}
