import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "Cookie Policy | Vanguard & Associates",
  description: "How Vanguard & Associates uses cookies and similar tracking technologies.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12 space-y-3">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Legal Document</span>
            <h1 className="font-serif text-4xl md:text-5xl text-warm-white">Cookie Policy</h1>
            <p className="text-soft-gray/60 text-sm">Last updated: July 1, 2026</p>
          </div>
          <div className="space-y-10 text-soft-gray/80 text-sm leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">What Are Cookies</h2>
              <p>Cookies are small text files placed on your device when you visit our website. They allow us to recognize your device, maintain session state, and understand how you interact with our content.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">Cookies We Use</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse mt-2">
                  <thead>
                    <tr className="border-b border-luxury-gold/20">
                      <th className="text-left py-2 pr-4 text-luxury-gold font-semibold uppercase tracking-wider">Cookie</th>
                      <th className="text-left py-2 pr-4 text-luxury-gold font-semibold uppercase tracking-wider">Type</th>
                      <th className="text-left py-2 text-luxury-gold font-semibold uppercase tracking-wider">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-soft-gray/5">
                    <tr>
                      <td className="py-2.5 pr-4 font-mono text-warm-white">session_token</td>
                      <td className="py-2.5 pr-4">Essential</td>
                      <td className="py-2.5">Maintains authenticated session for client portal and admin dashboard</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 font-mono text-warm-white">vanguard-auth</td>
                      <td className="py-2.5 pr-4">Functional</td>
                      <td className="py-2.5">Persists user authentication state in local storage (Zustand)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 font-mono text-warm-white">_analytics</td>
                      <td className="py-2.5 pr-4">Analytics</td>
                      <td className="py-2.5">Anonymized usage analytics to improve website performance</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">Managing Cookies</h2>
              <p>You may disable cookies through your browser settings. Note that disabling essential cookies will prevent access to the client portal and secure messaging features. Our website respects the "Do Not Track" browser signal for analytics cookies.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">Contact</h2>
              <p>For questions about our cookie practices: <a href="mailto:privacy@vanguard-law.com" className="text-luxury-gold hover:underline">privacy@vanguard-law.com</a></p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
