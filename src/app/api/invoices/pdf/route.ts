import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import { connectToDatabase } from "@/lib/db/mongodb";
import AuditLog from "@/lib/models/AuditLog";
import { withApiHandler } from "@/lib/utils/api";

async function generatePdfInvoice(req: Request) {
  await connectToDatabase();

  const url = new URL(req.url);
  const clientName = url.searchParams.get("name") || "Valued Client";
  const email = url.searchParams.get("email") || "client@vanguard-law.com";
  const amount = url.searchParams.get("amount") || "250.00";
  const date = url.searchParams.get("date") || new Date().toLocaleDateString();
  const invoiceNumber = url.searchParams.get("invoice") || `INV-${Date.now().toString().slice(-6)}`;

  // Log to Audit Log database
  await AuditLog.create({
    userId: undefined,
    userEmail: email,
    role: "Client",
    action: "INVOICE_PDF_DOWNLOAD",
    details: `Downloaded PDF Invoice ${invoiceNumber} for initial consultation retainer.`,
    ipAddress: req.headers.get("x-forwarded-for") || "unknown",
  });

  // Create a PDF Document in memory
  const doc = new PDFDocument({ margin: 50 });
  const chunks: Buffer[] = [];

  doc.on("data", (chunk) => chunks.push(chunk));

  // Generate elegant luxury invoice layout
  // Header Branding
  doc.fillColor("#0B132B").fontSize(24).font("Helvetica-Bold").text("VANGUARD & ASSOCIATES", 50, 50);
  doc.fontSize(8).font("Helvetica").text("LLP | ADVOCACY & TRANS-BORDER COUNSEL", 51, 75);

  // Invoice Title
  doc.fillColor("#D4AF37").fontSize(14).font("Helvetica-Bold").text("RECEIPT / STATEMENT", 50, 110);
  
  // Divider
  doc.strokeColor("#E0E2E5").lineWidth(1).moveTo(50, 130).lineTo(550, 130).stroke();

  // Meta details (Invoice, Date)
  doc.fillColor("#121212").fontSize(10).font("Helvetica-Bold").text(`INVOICE NO: ${invoiceNumber}`, 50, 145);
  doc.font("Helvetica").text(`DATE ISSUED: ${date}`, 50, 160);
  doc.text("STATUS: PAID (RETAINER CREDITED)", 50, 175);

  // Client Details
  doc.font("Helvetica-Bold").text("BILL TO:", 350, 145);
  doc.font("Helvetica").text(clientName, 350, 160);
  doc.text(email, 350, 175);

  // Itemized Table
  doc.strokeColor("#E0E2E5").lineWidth(1).moveTo(50, 205).lineTo(550, 205).stroke();
  doc.font("Helvetica-Bold").text("DESCRIPTION", 60, 215);
  doc.text("QUANTITY", 360, 215);
  doc.text("AMOUNT", 460, 215);
  doc.strokeColor("#E0E2E5").lineWidth(1).moveTo(50, 230).lineTo(550, 230).stroke();

  // Line item
  doc.font("Helvetica").text("Initial Legal Conflict Analysis & Consultation Retainer", 60, 245);
  doc.text("1.00", 360, 245);
  doc.text(`$${amount}`, 460, 245);

  doc.strokeColor("#E0E2E5").lineWidth(1).moveTo(50, 270).lineTo(550, 270).stroke();

  // Totals
  doc.font("Helvetica-Bold").text("TOTAL LEDGER RETENTION:", 300, 285);
  doc.fillColor("#D4AF37").text(`$${amount} USD`, 460, 285);

  // Footer Disclaimers
  doc.fillColor("#121212").fontSize(8).font("Helvetica-Oblique").text(
    "* Sum is credited back to final corporate retainers upon execution of representation mandates.",
    50,
    350
  );
  doc.text(
    "All interactions are protected by attorney-client confidentiality rules.",
    50,
    365
  );

  doc.end();

  // Wait for document build completion
  const pdfBuffer = await new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", (err) => reject(err));
  });

  return new Response(new Uint8Array(pdfBuffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="Invoice-${invoiceNumber}.pdf"`,
    },
  });
}

export const GET = withApiHandler(generatePdfInvoice);
