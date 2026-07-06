import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "Privacy Policy | Vanguard & Associates",
  description: "How Vanguard & Associates collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12 space-y-3">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Legal Document</span>
            <h1 className="font-serif text-4xl md:text-5xl text-warm-white">Privacy Policy</h1>
            <p className="text-soft-gray/60 text-sm">Last updated: July 1, 2026</p>
          </div>

          <div className="space-y-10 text-soft-gray/80 text-sm leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">1. Introduction</h2>
              <p>Vanguard & Associates LLP ("Firm," "we," "us," or "our") is committed to protecting the privacy and confidentiality of all personal information entrusted to us. This Privacy Policy describes our practices regarding the collection, use, disclosure, and safeguarding of information obtained through our website and services.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">2. Information We Collect</h2>
              <p>We may collect: contact and identification information (name, email, phone number); legal matter information submitted through intake forms; appointment scheduling data; usage and analytics data; and communications transmitted through our encrypted messaging channels.</p>
              <p>All information submitted through consultation intake forms is treated as confidential legal communication, subject to attorney-client privilege to the fullest extent permitted by applicable professional rules.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">3. How We Use Your Information</h2>
              <p>We use collected information to: respond to legal inquiries and schedule consultations; maintain client relationship records; send appointment confirmations and case updates; comply with legal and regulatory obligations; improve our website and services; and send relevant legal updates (with your consent).</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">4. Data Security</h2>
              <p>We implement industry-standard security measures including AES-256 database encryption, secure HTTPS transmission, JWT-authenticated access controls, and role-based access restriction. We conduct regular security audits and maintain detailed access logs for all system interactions.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">5. Data Retention</h2>
              <p>Client matter records are retained for a minimum of seven (7) years following the conclusion of representation, as required by applicable bar association rules. Contact inquiry records are retained for three (3) years.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">6. Your Rights (GDPR / CCPA)</h2>
              <p>Depending on your jurisdiction, you may have rights to access, correct, delete, or restrict processing of your personal data. To exercise these rights, contact our Data Protection Officer at privacy@vanguard-law.com.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">7. Contact</h2>
              <p>Questions regarding this policy may be directed to: <a href="mailto:privacy@vanguard-law.com" className="text-luxury-gold hover:underline">privacy@vanguard-law.com</a> | Vanguard & Associates LLP, 55 Wall Street Suite 900, New York, NY 10005.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
