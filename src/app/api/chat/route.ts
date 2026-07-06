import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import PracticeArea from "@/lib/models/PracticeArea";
import Attorney from "@/lib/models/Attorney";
import ContactForm from "@/lib/models/ContactForm";
import { withApiHandler } from "@/lib/utils/api";

// Seed/Fallback data to ensure the demo is functional out of the box
const FALLBACK_PRACTICE_AREAS = [
  { slug: "corporate-law", title: "Corporate & M&A", description: "Structured finance, cross-border mergers, and venture transactions." },
  { slug: "cyber-law", title: "Cybersecurity & Data Privacy", description: "Defense against federal investigations, security breaches, and compliance." },
  { slug: "civil-litigation", title: "High-Stakes Civil Litigation", description: "Multi-million dollar business torts, contract disputes, and appeals." },
  { slug: "ip-law", title: "Intellectual Property & Patents", description: "Patent prosecutions, trade secrets defense, and global trademark portfolios." },
];

const FALLBACK_ATTORNEYS = [
  { name: "Alexander Vance, Esq.", title: "Senior Managing Partner", specialties: ["High-Stakes Civil Litigation", "Corporate & M&A"] },
  { name: "Evelyn Sterling", title: "Partner, Cyber Defense", specialties: ["Cybersecurity & Data Privacy", "IP & Patents"] },
  { name: "Marcus Thorne", title: "Senior Counsel", specialties: ["Intellectual Property & Patents", "Corporate & M&A"] },
];

async function handleChat(req: Request) {
  await connectToDatabase();

  const body = await req.json();
  const { message, history = [], isLeadCapture = false, leadData = null } = body;

  // 1. Process Lead Capture flow
  if (isLeadCapture && leadData) {
    const { name, email, phone, details } = leadData;
    
    // Save lead to database as a ContactForm
    const newLead = await ContactForm.create({
      name,
      email,
      phone,
      subject: "AI Assistant Lead Capture",
      message: details || "Lead captured during automated chat session.",
      status: "New",
    });

    return NextResponse.json({
      success: true,
      message: "Lead successfully recorded",
      reply: `Thank you, ${name}. I have registered your inquiry in our system. A legal representative will contact you shortly at ${email} or ${phone}.`,
      leadSaved: true,
      leadId: newLead._id,
    });
  }

  const query = (message || "").toLowerCase();

  // 2. Fetch data from DB or fall back to static list
  let practiceAreas = await PracticeArea.find({}).lean();
  if (practiceAreas.length === 0) practiceAreas = FALLBACK_PRACTICE_AREAS as any;

  let attorneys = await Attorney.find({}).lean();
  if (attorneys.length === 0) attorneys = FALLBACK_ATTORNEYS as any;

  // 3. Intelligently route user inquiry based on keyword analysis
  let reply = "";
  let richCards: any[] = [];
  let triggerLeadCapture = false;

  if (query.includes("fee") || query.includes("cost") || query.includes("price") || query.includes("charge")) {
    reply = "Vanguard & Associates works on standard hourly corporate retainers ($450–$900/hr) depending on counsel seniority. For initial consultations, we offer a flat rate of $250 which is credited back to your account upon formal representation. Would you like to schedule an appointment?";
    richCards = [
      { type: "cta", label: "Schedule Initial Consultation", url: "/book" }
    ];
  } else if (query.includes("practice") || query.includes("specialt") || query.includes("service") || query.includes("areas")) {
    reply = "Vanguard & Associates offers specialized, tier-1 legal representation in several core domains. Here are our active practice groups:";
    richCards = practiceAreas.map((pa: any) => ({
      type: "practice",
      title: pa.title,
      description: pa.description,
      url: `/practice-areas/${pa.slug || pa.id}`
    }));
  } else if (query.includes("attorney") || query.includes("lawyer") || query.includes("partner") || query.includes("who works")) {
    reply = "Our legal staff consists of Ivy League graduates with extensive corporate counsel experience. Here are some of our senior attorneys:";
    richCards = attorneys.map((at: any) => ({
      type: "attorney",
      title: at.name,
      subtitle: at.title,
      description: `Specializes in: ${at.specialties ? at.specialties.join(", ") : "Corporate Law"}`
    }));
  } else if (query.includes("book") || query.includes("schedule") || query.includes("appointment") || query.includes("consult")) {
    reply = "I can assist you with scheduling a consultation. To help me find the best counsel, could you provide your contact details and a brief outline of your legal matter?";
    triggerLeadCapture = true;
  } else if (query.includes("confidential") || query.includes("privat") || query.includes("secure")) {
    reply = "Absolutely. All interactions with this assistant, and all subsequent communications with Vanguard & Associates, are strictly protected by Attorney-Client Privilege. Your information is encrypted and stored in full compliance with cybersecurity laws.";
  } else {
    // General conversational response
    reply = "Hello. I am the Vanguard AI Legal Assistant. I can help you search our practice groups, learn about our managing attorneys, explain our billing structure, or help you book a private consultation. How may I assist you today?";
    richCards = [
      { type: "quick_query", label: "Browse Practice Areas", query: "Show me your practice areas" },
      { type: "quick_query", label: "Meet Managing Partners", query: "Who are your attorneys?" },
      { type: "quick_query", label: "Schedule a Consultation", query: "I want to book an appointment" }
    ];
  }

  return NextResponse.json({
    success: true,
    reply,
    richCards,
    triggerLeadCapture,
  });
}

export const POST = withApiHandler(handleChat);
