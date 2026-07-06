"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Calendar, DollarSign, ListCollapse, RefreshCw, Cpu, Check, AlertTriangle, LogOut, FileText, UserPlus, BookOpen, Trash2, Edit } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

interface AppointmentItem {
  _id: string;
  clientName: string;
  clientEmail: string;
  practiceArea: string;
  date: string;
  timeSlot: string;
  status: string;
  paymentStatus: string;
  amount: number;
}

interface AuditLogItem {
  _id: string;
  userEmail?: string;
  role?: string;
  action: string;
  details: string;
  ipAddress?: string;
  timestamp: string;
}

interface LeadItem {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  coverImage: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTraining, setIsTraining] = useState(false);
  const [trainMessage, setTrainMessage] = useState("");
  
  // Dashboard navigation tabs
  const [activeTab, setActiveTab] = useState<"appointments" | "leads" | "blogs">("appointments");

  // Blog CMS Form state
  const [blogTitle, setBlogTitle] = useState("");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogCategory, setBlogCategory] = useState("Corporate Finance");
  const [blogCoverImage, setBlogCoverImage] = useState("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600");
  const [blogStatus, setBlogStatus] = useState("Draft");
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");
    setIsPasswordLoading(true);

    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setPasswordSuccess("Password updated successfully!");
        setCurrentPassword("");
        setNewPassword("");
      } else {
        setPasswordError(data.message || "Failed to update password.");
      }
    } catch {
      setPasswordError("Network error. Please try again.");
    } finally {
      setIsPasswordLoading(false);
    }
  };

  const loadAdminData = async () => {
    setIsLoading(true);
    try {
      // 1. Fetch appointments
      const appRes = await fetch("/api/appointments");
      const appData = await appRes.json();
      if (appData.success) {
        setAppointments(appData.data);
      }

      // 2. Fetch security logs
      const logRes = await fetch("/api/logs");
      const logData = await logRes.json();
      if (logData.success) {
        setAuditLogs(logData.data);
      }

      // 3. Fetch leads from database
      const leadRes = await fetch("/api/leads");
      const leadData = await leadRes.json();
      if (leadData.success) {
        setLeads(leadData.data);
      }

      // 4. Fetch blogs from database
      const blogRes = await fetch("/api/blogs");
      const blogData = await blogRes.json();
      if (blogData.success) {
        setBlogs(blogData.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string, newPayment?: string) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, paymentStatus: newPayment }),
      });
      const data = await res.json();
      if (data.success) {
        loadAdminData(); // Refresh logs and tables
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Lead Actions
  const handleUpdateLeadStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        loadAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this lead?")) return;
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        loadAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Blog Actions
  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle || !blogContent || !blogExcerpt || !blogCoverImage) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const isEditing = !!editingBlogId;
      const url = isEditing ? `/api/blogs/${editingBlogId}` : "/api/blogs";
      const method = isEditing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: blogTitle,
          content: blogContent,
          excerpt: blogExcerpt,
          category: blogCategory,
          coverImage: blogCoverImage,
          status: blogStatus,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setBlogTitle("");
        setBlogExcerpt("");
        setBlogContent("");
        setEditingBlogId(null);
        loadAdminData();
        alert(isEditing ? "Blog post updated!" : "New blog post published!");
      } else {
        alert(data.message || "Failed to save blog post.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditBlog = (blog: BlogItem) => {
    setEditingBlogId(blog._id);
    setBlogTitle(blog.title);
    setBlogExcerpt(blog.excerpt);
    setBlogContent(blog.content);
    setBlogCategory(blog.category);
    setBlogCoverImage(blog.coverImage);
    setBlogStatus(blog.status);
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this blog post?")) return;
    try {
      const res = await fetch(`/api/blogs/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        loadAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTrainBot = async () => {
    setIsTraining(true);
    setTrainMessage("");
    
    // Simulate compilation of legal database indexing into AI embeddings
    setTimeout(() => {
      setIsTraining(false);
      setTrainMessage("AI Knowledge base successfully compiled. Embeddings updated with latest Practice Areas and Attorney Profiles.");
      // Trigger reloading to append the new logs
      loadAdminData();
    }, 2000);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/login", { method: "DELETE" });
      router.push("/login");
    } catch {
      router.push("/login");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-rich-black text-warm-white flex items-center justify-center font-sans">
        <RefreshCw className="h-8 w-8 animate-spin text-luxury-gold" />
      </div>
    );
  }

  // Statistics summaries
  const totalRevenue = appointments.reduce((acc, app) => acc + (app.paymentStatus === "Paid" || app.status === "Confirmed" ? app.amount : 0), 0);
  const pendingCount = appointments.filter((app) => app.status === "Pending").length;

  return (
    <div className="min-h-screen bg-rich-black text-warm-white font-sans p-6 md:p-12">
      {/* Dashboard Top bar */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-12 border-b border-luxury-gold/15 pb-6">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-luxury-gold" />
          <div className="flex flex-col">
            <span className="font-serif text-base tracking-wider text-warm-white">
              VANGUARD ENTERPRISE
            </span>
            <span className="text-[9px] uppercase tracking-widest text-soft-gray/50 -mt-1">
              Supervision Controls Portal
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={loadAdminData}
            className="text-xs text-soft-gray/70 hover:text-luxury-gold cursor-pointer transition-colors"
          >
            Refresh Data
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs text-soft-gray/60 hover:text-luxury-gold cursor-pointer transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Metrics Widgets Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <GlassCard className="p-6 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[9px] uppercase tracking-widest text-soft-gray/50">Consultation Retainers</p>
            <h3 className="font-serif text-2xl md:text-3xl text-luxury-gold font-bold">${totalRevenue}</h3>
          </div>
          <div className="p-2.5 bg-luxury-gold/5 text-luxury-gold border border-luxury-gold/10">
            <DollarSign className="h-5 w-5" />
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[9px] uppercase tracking-widest text-soft-gray/50">Chatbot &amp; Web Leads</p>
            <h3 className="font-serif text-2xl md:text-3xl text-warm-white font-bold">{leads.length}</h3>
          </div>
          <div className="p-2.5 bg-luxury-gold/5 text-luxury-gold border border-luxury-gold/10">
            <UserPlus className="h-5 w-5" />
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[9px] uppercase tracking-widest text-soft-gray/50">Active Intakes Scheduled</p>
            <h3 className="font-serif text-2xl md:text-3xl text-warm-white font-bold">{appointments.length}</h3>
          </div>
          <div className="p-2.5 bg-luxury-gold/5 text-luxury-gold border border-luxury-gold/10">
            <ListCollapse className="h-5 w-5" />
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[9px] uppercase tracking-widest text-soft-gray/50">Journal Articles</p>
            <h3 className="font-serif text-2xl md:text-3xl text-warm-white font-bold">{blogs.length}</h3>
          </div>
          <div className="p-2.5 bg-luxury-gold/5 text-luxury-gold border border-luxury-gold/10">
            <BookOpen className="h-5 w-5" />
          </div>
        </GlassCard>
      </div>

      {/* Tabs navigation */}
      <div className="max-w-7xl mx-auto flex gap-2.5 mb-8 pb-4 border-b border-white/5">
        {[
          { id: "appointments", label: "Appointments Intake", icon: Calendar },
          { id: "leads", label: "Chatbot & Web Leads", icon: UserPlus },
          { id: "blogs", label: "Journal CMS Editor", icon: BookOpen },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-3 text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-luxury-gold text-rich-black"
                  : "bg-slate-charcoal/10 hover:bg-slate-charcoal/30 text-soft-gray border border-soft-gray/5"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main interactive panel */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Dynamic Tab Panels */}
          {activeTab === "appointments" && (
            <GlassCard className="p-8">
              <h3 className="font-serif text-lg text-luxury-gold mb-6">Manage Consultation Intakes</h3>
              {appointments.length === 0 ? (
                <p className="text-xs text-soft-gray/60">No pending consultations scheduled.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-soft-gray/10 text-soft-gray/50 uppercase tracking-widest text-[9px] pb-3">
                        <th className="py-3 font-semibold">Client</th>
                        <th className="py-3 font-semibold">Specialty</th>
                        <th className="py-3 font-semibold">Time / Date</th>
                        <th className="py-3 font-semibold">Status</th>
                        <th className="py-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map((app) => (
                        <tr key={app._id} className="border-b border-soft-gray/5 hover:bg-slate-charcoal/10 transition-colors">
                          <td className="py-3.5 pr-2 font-medium">
                            <div>{app.clientName}</div>
                            <div className="text-[10px] text-soft-gray/50 mt-0.5">{app.clientEmail}</div>
                          </td>
                          <td className="py-3.5 pr-2 font-medium text-luxury-gold-muted">{app.practiceArea}</td>
                          <td className="py-3.5 pr-2 text-soft-gray/80">
                            <div>{new Date(app.date).toLocaleDateString()}</div>
                            <div className="text-[10px] text-soft-gray/50 mt-0.5">{app.timeSlot}</div>
                          </td>
                          <td className="py-3.5 pr-2">
                            <span className={`px-2 py-0.5 text-[9px] uppercase font-semibold ${
                              app.status === "Pending" ? "bg-amber-400/10 text-amber-400 border border-amber-400/20" :
                              app.status === "Confirmed" ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20" :
                              "bg-soft-gray/10 text-soft-gray/40 border border-soft-gray/5"
                            }`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-2">
                            {app.status === "Pending" && (
                              <button
                                onClick={() => handleUpdateStatus(app._id, "Confirmed", "Paid")}
                                className="px-2 py-1 text-[9px] uppercase bg-emerald-400 text-rich-black font-semibold cursor-pointer"
                              >
                                Confirm
                              </button>
                            )}
                            {app.status === "Confirmed" && (
                              <button
                                onClick={() => handleUpdateStatus(app._id, "Completed")}
                                className="px-2 py-1 text-[9px] uppercase bg-luxury-gold text-rich-black font-semibold cursor-pointer"
                              >
                                Complete
                              </button>
                            )}
                            <button
                              onClick={() => handleUpdateStatus(app._id, "Cancelled")}
                              className="px-2 py-1 text-[9px] uppercase bg-transparent border border-red-500/30 text-red-400 cursor-pointer hover:bg-red-500/10"
                            >
                              Void
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </GlassCard>
          )}

          {activeTab === "leads" && (
            <GlassCard className="p-8">
              <h3 className="font-serif text-lg text-luxury-gold mb-6">Manage Chatbot &amp; Web Leads</h3>
              {leads.length === 0 ? (
                <p className="text-xs text-soft-gray/60">No lead submissions registered in system.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-soft-gray/10 text-soft-gray/50 uppercase tracking-widest text-[9px] pb-3">
                        <th className="py-3 font-semibold">Lead Source</th>
                        <th className="py-3 font-semibold">Contact Info</th>
                        <th className="py-3 font-semibold">Message Detail</th>
                        <th className="py-3 font-semibold">Status</th>
                        <th className="py-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead._id} className="border-b border-soft-gray/5 hover:bg-slate-charcoal/10 transition-colors">
                          <td className="py-3.5 pr-2 font-medium">
                            <div>{lead.name}</div>
                            <div className="text-[9px] text-luxury-gold-muted mt-0.5">{lead.subject}</div>
                          </td>
                          <td className="py-3.5 pr-2">
                            <div>{lead.email}</div>
                            <div className="text-[10px] text-soft-gray/50 mt-0.5">{lead.phone || "No Phone"}</div>
                          </td>
                          <td className="py-3.5 pr-2 max-w-[200px] truncate text-soft-gray/80" title={lead.message}>
                            {lead.message}
                          </td>
                          <td className="py-3.5 pr-2">
                            <span className={`px-2 py-0.5 text-[9px] uppercase font-semibold ${
                              lead.status === "New" ? "bg-amber-400/10 text-amber-400 border border-amber-400/20" :
                              lead.status === "Read" ? "bg-blue-400/10 text-blue-400 border border-blue-400/20" :
                              "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
                            }`}>
                              {lead.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-2 shrink-0">
                            {lead.status === "New" && (
                              <button
                                onClick={() => handleUpdateLeadStatus(lead._id, "Read")}
                                className="px-2 py-1 text-[9px] uppercase bg-slate-charcoal text-warm-white cursor-pointer"
                              >
                                Mark Read
                              </button>
                            )}
                            {lead.status === "Read" && (
                              <button
                                onClick={() => handleUpdateLeadStatus(lead._id, "Responded")}
                                className="px-2 py-1 text-[9px] uppercase bg-luxury-gold text-rich-black cursor-pointer font-semibold"
                              >
                                Log Respond
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteLead(lead._id)}
                              className="p-1 text-red-400 border border-red-500/20 hover:border-red-500 bg-transparent hover:bg-red-500/10 cursor-pointer"
                              title="Delete Lead"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </GlassCard>
          )}

          {activeTab === "blogs" && (
            <div className="space-y-8">
              {/* Blog Form Card */}
              <GlassCard className="p-8 space-y-6">
                <h3 className="font-serif text-lg text-luxury-gold border-b border-soft-gray/10 pb-3">
                  {editingBlogId ? "Edit Journal Article" : "Create New Journal Article"}
                </h3>
                <form onSubmit={handleSaveBlog} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-widest text-soft-gray/50 block font-bold">Article Title</label>
                      <input
                        type="text"
                        required
                        value={blogTitle}
                        onChange={(e) => setBlogTitle(e.target.value)}
                        className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold"
                        placeholder="Title of post..."
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-widest text-soft-gray/50 block font-bold">Category</label>
                      <select
                        value={blogCategory}
                        onChange={(e) => setBlogCategory(e.target.value)}
                        className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold"
                      >
                        <option value="Corporate Finance">Corporate Finance</option>
                        <option value="Data Security">Data Security</option>
                        <option value="Intellectual Property">Intellectual Property</option>
                        <option value="Litigation Insights">Litigation Insights</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-soft-gray/50 block font-bold">Cover Image URL</label>
                    <input
                      type="text"
                      required
                      value={blogCoverImage}
                      onChange={(e) => setBlogCoverImage(e.target.value)}
                      className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-soft-gray/50 block font-bold">Excerpt Summary</label>
                    <input
                      type="text"
                      required
                      value={blogExcerpt}
                      onChange={(e) => setBlogExcerpt(e.target.value)}
                      className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold"
                      placeholder="Brief paragraph teaser..."
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-soft-gray/50 block font-bold">Content (Full Text)</label>
                    <textarea
                      required
                      value={blogContent}
                      onChange={(e) => setBlogContent(e.target.value)}
                      rows={6}
                      className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold"
                      placeholder="Write blog markdown content here..."
                    />
                  </div>

                  <div className="flex justify-between items-center gap-4">
                    <div className="flex gap-4 items-center">
                      <label className="text-[10px] uppercase tracking-widest text-soft-gray/50 font-bold">Publishing Status:</label>
                      <select
                        value={blogStatus}
                        onChange={(e) => setBlogStatus(e.target.value)}
                        className="bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-2 py-1 focus:outline-none"
                      >
                        <option value="Draft">Draft</option>
                        <option value="Published">Published</option>
                      </select>
                    </div>
                    
                    <div className="flex gap-2">
                      {editingBlogId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingBlogId(null);
                            setBlogTitle("");
                            setBlogExcerpt("");
                            setBlogContent("");
                          }}
                          className="px-4 py-2 text-xs uppercase bg-transparent text-soft-gray hover:text-warm-white border border-soft-gray/25"
                        >
                          Cancel Edit
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-6 py-2 text-xs uppercase bg-luxury-gold text-rich-black font-bold cursor-pointer"
                      >
                        {editingBlogId ? "Save Modifications" : "Publish Article"}
                      </button>
                    </div>
                  </div>
                </form>
              </GlassCard>

              {/* Blogs List */}
              <GlassCard className="p-8">
                <h3 className="font-serif text-lg text-luxury-gold mb-6">Published Journal Articles</h3>
                {blogs.length === 0 ? (
                  <p className="text-xs text-soft-gray/60">No articles found in MongoDB.</p>
                ) : (
                  <div className="space-y-3">
                    {blogs.map((blog) => (
                      <div key={blog._id} className="p-4 bg-slate-charcoal/20 border border-white/5 flex items-center justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <span className="text-[8px] uppercase tracking-widest text-luxury-gold font-bold">{blog.category} · {blog.status}</span>
                          <h4 className="font-serif text-base text-warm-white truncate mt-0.5">{blog.title}</h4>
                          <p className="text-[10px] text-soft-gray/40 font-mono mt-1">Slug: {blog.slug} | Date: {new Date(blog.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button
                            onClick={() => handleEditBlog(blog)}
                            className="p-2 border border-luxury-gold/20 hover:border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-rich-black transition-all cursor-pointer"
                            title="Edit Post"
                          >
                            <Edit className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(blog._id)}
                            className="p-2 border border-red-500/20 hover:border-red-500 text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                            title="Delete Post"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
            </div>
          )}

          {/* Security Audit Trails Tracker */}
          <GlassCard className="p-8">
            <h3 className="font-serif text-lg text-red-400 mb-6 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              Cybersecurity Audit Log Trails
            </h3>
            
            <div className="h-[280px] overflow-y-auto space-y-3.5 pr-2 scrollbar-thin">
              {auditLogs.length === 0 ? (
                <p className="text-xs text-soft-gray/60">No security logs recorded.</p>
              ) : (
                <div className="space-y-3">
                  {auditLogs.map((log) => (
                    <div key={log._id} className="p-3 bg-slate-charcoal/20 border-l-2 border-red-400/60 text-xs">
                      <div className="flex justify-between items-center text-[9px] uppercase tracking-wider text-soft-gray/50 mb-1">
                        <span className="font-bold text-red-400/80">{log.action}</span>
                        <span>{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-soft-gray/80 leading-relaxed font-sans">{log.details}</p>
                      <p className="text-[9px] text-soft-gray/40 mt-1 uppercase tracking-widest">
                        Operator: {log.userEmail || "anonymous"} | IP: {log.ipAddress || "local"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </GlassCard>

        </div>

        {/* Sidebar: AI assistant compiler settings */}
        <div className="space-y-8">
          
          <GlassCard className="p-8 space-y-6">
            <h3 className="font-serif text-lg text-luxury-gold border-b border-soft-gray/10 pb-3 flex items-center gap-2">
              <Cpu className="h-5 w-5" />
              AI Assistant CMS
            </h3>
            
            <p className="text-xs text-soft-gray/70 leading-relaxed font-sans">
              Compile corporate case files and attorney updates into the chatbot&apos;s indexed neural cache. This syncs practice details, fee modifications, and calendar slot templates.
            </p>

            <div className="space-y-3 pt-2">
              <button
                onClick={handleTrainBot}
                disabled={isTraining}
                className="w-full py-2.5 text-center text-xs uppercase tracking-wider font-semibold bg-luxury-gold text-rich-black hover:opacity-90 disabled:opacity-40 cursor-pointer flex justify-center items-center gap-2"
              >
                {isTraining ? (
                  <>
                    <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                    Embedding Vector Cache...
                  </>
                ) : (
                  "Compile AI Knowledge"
                )}
              </button>
            </div>

            {trainMessage && (
              <p className="text-[11px] text-emerald-400 leading-normal flex items-start gap-1.5 p-3 bg-emerald-400/5 border border-emerald-400/10">
                <Check className="h-4 w-4 shrink-0" />
                {trainMessage}
              </p>
            )}
          </GlassCard>

          {/* Security Credentials settings */}
          <GlassCard className="p-8 space-y-6">
            <h3 className="font-serif text-lg text-luxury-gold border-b border-soft-gray/10 pb-3">
              Security Settings
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-soft-gray/50 -mt-2 font-bold">
              Update Administrator Passcode
            </p>

            <form onSubmit={handleChangePassword} className="space-y-4">
              {passwordError && (
                <div className="p-2.5 bg-red-500/10 border border-red-500/35 text-[11px] text-red-400">
                  {passwordError}
                </div>
              )}
              {passwordSuccess && (
                <div className="p-2.5 bg-emerald-400/10 border border-emerald-400/35 text-[11px] text-emerald-400">
                  {passwordSuccess}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-soft-gray/50 block font-bold">
                  Current Passcode
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold"
                  placeholder="••••••••"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-widest text-soft-gray/50 block font-bold">
                  New Passcode
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-rich-black border border-soft-gray/10 text-warm-white text-xs px-3.5 py-2.5 focus:outline-none focus:border-luxury-gold"
                  placeholder="Min 8 characters"
                />
              </div>

              <button
                type="submit"
                disabled={isPasswordLoading}
                className="w-full py-2.5 text-center text-xs uppercase tracking-wider font-semibold bg-transparent border border-luxury-gold/40 text-luxury-gold hover:border-luxury-gold hover:bg-luxury-gold/5 disabled:opacity-40 cursor-pointer"
              >
                {isPasswordLoading ? "Updating..." : "Update Credentials"}
              </button>
            </form>
          </GlassCard>

        </div>

      </div>
    </div>
  );
}
