import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import Blog from "@/lib/models/Blog";
import AuditLog from "@/lib/models/AuditLog";
import { withApiHandler, successResponse, errorResponse } from "@/lib/utils/api";

async function getBlogsHandler(req: Request) {
  await connectToDatabase();
  const blogs = await Blog.find({}).sort({ createdAt: -1 });
  return successResponse(blogs, "Blogs retrieved successfully");
}

async function createBlogHandler(req: Request) {
  await connectToDatabase();
  const body = await req.json();
  const { title, content, excerpt, category, tags = [], coverImage, status = "Draft", authorName = "Alexander Vance, Esq." } = body;

  if (!title || !content || !excerpt || !category || !coverImage) {
    return errorResponse("Required fields (title, content, excerpt, category, coverImage) are missing.", 400);
  }

  // Generate URL slug from title
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const newBlog = await Blog.create({
    title,
    slug,
    content,
    excerpt,
    category,
    tags,
    coverImage,
    status,
    authorName,
  });

  await AuditLog.create({
    userEmail: "admin@vanguard-law.com",
    role: "Admin",
    action: "BLOG_CREATE",
    details: `Created blog post titled "${title}" with slug "${slug}".`,
  });

  return successResponse(newBlog, "Blog post created successfully", 201);
}

export const GET = withApiHandler(getBlogsHandler);
export const POST = withApiHandler(createBlogHandler);
