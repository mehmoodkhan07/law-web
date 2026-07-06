import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "Terms of Representation | Vanguard & Associates",
  description: "Terms governing the use of Vanguard & Associates website and engagement of legal services.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12 space-y-3">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Legal Document</span>
            <h1 className="font-serif text-4xl md:text-5xl text-warm-white">Terms of Representation</h1>
            <p className="text-soft-gray/60 text-sm">Last updated: July 1, 2026</p>
          </div>
          <div className="space-y-10 text-soft-gray/80 text-sm leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">1. No Attorney-Client Relationship</h2>
              <p>Visiting this website, submitting a contact form, or communicating through our AI assistant does NOT create an attorney-client relationship. A formal engagement is established only upon execution of a written Representation Agreement and completion of our conflict-of-interest screening process.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">2. Not Legal Advice</h2>
              <p>Content on this website is provided for general informational purposes only and does not constitute legal advice. Laws vary by jurisdiction and change frequently. Do not act upon information found on this site without first consulting with a qualified attorney.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">3. Consultation Fee</h2>
              <p>Initial consultations are subject to a flat intake fee of $250 USD, credited fully to the client's retainer ledger upon formal engagement. This fee is non-refundable if the client elects not to proceed with representation following the consultation.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">4. Intellectual Property</h2>
              <p>All content, trademarks, logos, design elements, and materials on this website are the exclusive property of Vanguard & Associates LLP and may not be reproduced, distributed, or used without prior written authorization.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">5. Jurisdictional Limitations</h2>
              <p>Vanguard & Associates is licensed to practice law in New York, California, Delaware, and England & Wales. Nothing herein constitutes an offer to represent clients in jurisdictions where the Firm is not licensed, without appropriate co-counsel arrangements.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">6. Governing Law</h2>
              <p>These terms are governed by the laws of the State of New York, without regard to conflict of law provisions. Any disputes shall be subject to the exclusive jurisdiction of the courts of New York County.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
