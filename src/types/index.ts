// TypeScript Types & Interfaces for the entire Vanguard application

export type UserRole =
  | "SuperAdmin"
  | "ManagingPartner"
  | "Attorney"
  | "Paralegal"
  | "Receptionist"
  | "Marketing"
  | "Editor"
  | "Client";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAttorney {
  _id: string;
  name: string;
  title: string;
  email: string;
  phone?: string;
  linkedin?: string;
  image: string;
  bio: string;
  education: string[];
  experience: string[];
  awards: string[];
  admissions: string[];
  memberships: string[];
  languages: string[];
  practiceAreas: string[];
  rating: number;
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface IProcessStep {
  title: string;
  description: string;
}

export interface IFAQItem {
  _id?: string;
  id?: number | string;
  question?: string;
  title?: string;
  answer?: string;
  content?: string;
}

export interface IPracticeArea {
  _id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  longDescription: string;
  processes: IProcessStep[];
  faqs: IFAQItem[];
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface IAppointment {
  _id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientId?: string;
  attorneyId?: string;
  practiceArea: string;
  date: string;
  timeSlot: string;
  caseDescription: string;
  fileAttachmentUrl?: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Completed";
  paymentStatus: "Unpaid" | "Paid";
  amount: number;
  createdAt: string;
  updatedAt: string;
}

export interface IInvoiceItem {
  description: string;
  amount: number;
}

export interface IInvoice {
  _id: string;
  appointmentId?: string;
  clientName: string;
  clientEmail: string;
  caseTitle: string;
  invoiceNumber: string;
  items: IInvoiceItem[];
  totalAmount: number;
  status: "Unpaid" | "Paid" | "Void";
  dueDate: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IBlog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorName: string;
  authorImage?: string;
  coverImage: string;
  status: "Draft" | "Published";
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAuditLog {
  _id: string;
  userId?: string;
  userEmail?: string;
  role?: string;
  action: string;
  details: string;
  ipAddress?: string;
  timestamp: string;
}

export interface IContactForm {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: "New" | "Read" | "Responded";
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  richCards?: ChatRichCard[];
  timestamp: Date;
}

export interface ChatRichCard {
  type: "cta" | "practice" | "attorney" | "quick_query";
  title?: string;
  subtitle?: string;
  description?: string;
  label?: string;
  url?: string;
  query?: string;
}
