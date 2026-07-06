import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "Accessibility Statement | Vanguard & Associates",
  description: "Vanguard & Associates commitment to digital accessibility (WCAG 2.2 AA).",
};

export default function AccessibilityPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12 space-y-3">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Compliance Statement</span>
            <h1 className="font-serif text-4xl md:text-5xl text-warm-white">Accessibility Statement</h1>
            <p className="text-soft-gray/60 text-sm">Vanguard & Associates is committed to WCAG 2.2 Level AA compliance.</p>
          </div>
          <div className="space-y-10 text-soft-gray/80 text-sm leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">Our Commitment</h2>
              <p>We believe that legal services must be accessible to all individuals regardless of ability. Our website is built and tested against the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. We continually audit and improve our digital experience for users who rely on assistive technologies.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">Accessibility Features</h2>
              <ul className="list-disc pl-4 space-y-2">
                <li>Full keyboard navigation support across all interactive elements</li>
                <li>ARIA labels and landmark roles on all sections and controls</li>
                <li>Sufficient color contrast ratios (minimum 4.5:1 for body text)</li>
                <li>Proper focus indicators visible on all interactive components</li>
                <li>Screen reader-compatible markup and announced state changes</li>
                <li>Skip-to-main-content link on all pages</li>
                <li>Reduced motion support (respects prefers-reduced-motion)</li>
                <li>Alt text on all meaningful images</li>
                <li>Form error messages announced to assistive technologies</li>
              </ul>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">Known Limitations</h2>
              <p>Our 3D WebGL hero scene may not be fully accessible to screen reader users. We provide equivalent textual content for all information conveyed through the 3D elements. PDF documents generated through our client portal may require accessible readers; contact us if you need an alternative format.</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-serif text-xl text-luxury-gold">Report an Issue</h2>
              <p>If you encounter any accessibility barriers on our website, please contact us at <a href="mailto:accessibility@vanguard-law.com" className="text-luxury-gold hover:underline">accessibility@vanguard-law.com</a> or call <a href="tel:+12125550198" className="text-luxury-gold hover:underline">+1 (212) 555-0198</a>. We aim to respond within 2 business days.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
