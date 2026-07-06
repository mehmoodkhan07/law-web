// Application-wide constants

export const SITE_NAME = "Vanguard & Associates";
export const SITE_TAGLINE = "Tier-1 Corporate & Litigation Counsel";
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://vanguard-law.com";

// Contact information
export const CONTACT = {
  phone: "+1 (212) 555-0198",
  emergency: "+1 (800) 555-0911",
  email: "counsel@vanguard-law.com",
  whatsapp: "+12125550198",
  hours: "Mon–Fri: 8:00 AM – 7:00 PM EST",
};

// Office locations
export const OFFICES = [
  {
    city: "New York",
    address: "55 Wall Street, Suite 900",
    cityState: "New York, NY 10005",
    country: "United States",
    phone: "+1 (212) 555-0198",
    type: "Headquarters",
  },
  {
    city: "London",
    address: "12 St James's Square",
    cityState: "London, SW1Y 4RB",
    country: "United Kingdom",
    phone: "+44 20 7946 0958",
    type: "Regional Office",
  },
  {
    city: "Dubai",
    address: "DIFC Gate Village, Building 10",
    cityState: "Dubai, UAE",
    country: "United Arab Emirates",
    phone: "+971 4 555 0147",
    type: "Regional Office",
  },
];

// Practice area slugs
export const PRACTICE_SLUGS = [
  "corporate-law",
  "civil-litigation",
  "cyber-law",
  "ip-law",
  "family-law",
  "criminal-defense",
  "immigration",
  "tax-law",
  "employment-law",
  "international-law",
] as const;

// Time slots for consultation booking
export const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
] as const;

// Consultation flat fee
export const CONSULTATION_FEE = 250;

// User roles
export const USER_ROLES = [
  "SuperAdmin",
  "ManagingPartner",
  "Attorney",
  "Paralegal",
  "Receptionist",
  "Marketing",
  "Editor",
  "Client",
] as const;

// Admin roles (for RBAC gate)
export const ADMIN_ROLES = [
  "SuperAdmin",
  "ManagingPartner",
  "Attorney",
  "Paralegal",
  "Receptionist",
  "Marketing",
  "Editor",
] as const;

// API endpoints
export const API = {
  chat: "/api/chat",
  appointments: "/api/appointments",
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
  },
  invoices: {
    pdf: "/api/invoices/pdf",
  },
  logs: "/api/logs",
} as const;

// Social links
export const SOCIAL = {
  linkedin: "https://linkedin.com/company/vanguard-associates",
  twitter: "https://twitter.com/vanguardlaw",
} as const;
