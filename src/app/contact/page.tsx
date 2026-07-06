"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle2, Loader2, ExternalLink } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Input, TextArea } from "@/components/ui/Input";

const schema = z.object({
  name: z.string().min(2, "Full name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject required"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});
type FormValues = z.infer<typeof schema>;

const OFFICES = [
  {
    city: "New York",
    type: "Global Headquarters",
    address: "55 Wall Street, Suite 900",
    cityState: "New York, NY 10005, United States",
    phone: "+1 (212) 555-0198",
    email: "nyc@vanguard-law.com",
    hours: "Mon–Fri: 8:00 AM – 7:00 PM EST",
    mapUrl: "https://maps.google.com/?q=55+Wall+Street+New+York+NY",
  },
  {
    city: "London",
    type: "European Office",
    address: "12 St James's Square",
    cityState: "London, SW1Y 4RB, United Kingdom",
    phone: "+44 20 7946 0958",
    email: "london@vanguard-law.com",
    hours: "Mon–Fri: 9:00 AM – 6:00 PM GMT",
    mapUrl: "https://maps.google.com/?q=12+St+James+Square+London",
  },
  {
    city: "Dubai",
    type: "MENA Office",
    address: "DIFC Gate Village, Building 10",
    cityState: "Dubai, UAE",
    phone: "+971 4 555 0147",
    email: "dubai@vanguard-law.com",
    hours: "Sun–Thu: 9:00 AM – 6:00 PM GST",
    mapUrl: "https://maps.google.com/?q=DIFC+Gate+Village+Dubai",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    setServerError("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isLeadCapture: true,
          leadData: { name: data.name, email: data.email, phone: data.phone || "N/A", details: `[${data.subject}] ${data.message}` },
        }),
      });
      const result = await res.json();
      if (result.success) { setSubmitted(true); reset(); }
      else setServerError(result.message || "Submission failed. Please try again.");
    } catch { setServerError("Network error. Please try again."); }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-rich-black pt-32 pb-24 font-sans relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-luxury-gold/4 blur-[180px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-navy/50 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* Header */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-20 max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold font-sans">Get In Touch</span>
            <h1 className="font-serif text-5xl md:text-7xl text-warm-white mt-3 leading-tight">
              Begin Your <br /><span className="gold-gradient-text">Legal Consultation.</span>
            </h1>
            <p className="text-soft-gray/70 text-base leading-relaxed mt-6 max-w-xl">
              All initial communications are protected by attorney-client privilege. We respond to every inquiry within one business day.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Contact Form — spans 3 cols */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <GlassCard className="p-10">
                {submitted ? (
                  <div className="py-12 text-center space-y-5">
                    <div className="h-16 w-16 mx-auto rounded-full bg-luxury-gold/10 border border-luxury-gold/30 flex items-center justify-center">
                      <CheckCircle2 className="h-8 w-8 text-luxury-gold" />
                    </div>
                    <h3 className="font-serif text-2xl text-warm-white">Inquiry Received</h3>
                    <p className="text-sm text-soft-gray/70 max-w-sm mx-auto leading-relaxed">
                      Your message has been securely logged. A member of our intake team will respond within one business day.
                    </p>
                    <Button variant="secondary" onClick={() => setSubmitted(false)}>Send Another Inquiry</Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="border-b border-luxury-gold/15 pb-5 mb-6">
                      <h2 className="font-serif text-xl text-warm-white flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-luxury-gold" />
                        Confidential Inquiry Form
                      </h2>
                      <p className="text-[10px] uppercase tracking-widest text-soft-gray/40 mt-1">Encrypted & Privileged</p>
                    </div>

                    {serverError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/30 text-xs text-red-400">{serverError}</div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input label="Full Name" error={errors.name?.message} {...register("name")} />
                      <Input label="Email Address" type="email" error={errors.email?.message} {...register("email")} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input label="Phone (Optional)" type="tel" {...register("phone")} />
                      <Input label="Subject / Matter Type" error={errors.subject?.message} {...register("subject")} />
                    </div>
                    <TextArea label="Describe Your Legal Matter" error={errors.message?.message} {...register("message")} />

                    <div className="pt-4 border-t border-luxury-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
                      <p className="text-[10px] text-soft-gray/40 max-w-xs leading-relaxed">
                        Submission does not constitute attorney-client relationship until a conflict check is completed.
                      </p>
                      <Button variant="primary" type="submit" disabled={isSubmitting} magnetic>
                        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin mr-2" />Sending...</> : "Submit Inquiry"}
                      </Button>
                    </div>
                  </form>
                )}
              </GlassCard>
            </motion.div>

            {/* Contact Info — spans 2 cols */}
            <motion.div
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            >
              {/* Emergency line */}
              <GlassCard className="p-6 border-luxury-gold/30" glowColor="rgba(212,175,55,0.12)">
                <p className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold mb-2">24/7 Emergency Line</p>
                <a href="tel:+18005550911" className="font-serif text-2xl text-warm-white hover:text-luxury-gold transition-colors">
                  +1 (800) 555-0911
                </a>
                <p className="text-xs text-soft-gray/60 mt-1">For urgent legal matters requiring immediate counsel</p>
              </GlassCard>

              {/* Quick contact */}
              <GlassCard className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-luxury-gold mt-1 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-soft-gray/50 font-bold">General Inquiries</p>
                    <a href="mailto:counsel@vanguard-law.com" className="text-sm text-warm-white hover:text-luxury-gold transition-colors">
                      counsel@vanguard-law.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-luxury-gold mt-1 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-soft-gray/50 font-bold">New York HQ</p>
                    <a href="tel:+12125550198" className="text-sm text-warm-white hover:text-luxury-gold transition-colors">
                      +1 (212) 555-0198
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-luxury-gold mt-1 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-soft-gray/50 font-bold">Business Hours</p>
                    <p className="text-sm text-warm-white">Mon–Fri: 8:00 AM – 7:00 PM EST</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Office Locations */}
          <motion.div
            className="mt-24"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-10 space-y-2">
              <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">Global Presence</span>
              <h2 className="font-serif text-3xl md:text-4xl text-warm-white">Our Offices</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OFFICES.map((office, i) => (
                <GlassCard key={i} className="p-8 space-y-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold">{office.type}</p>
                    <h3 className="font-serif text-2xl text-warm-white mt-1">{office.city}</h3>
                  </div>
                  <div className="space-y-3 text-xs text-soft-gray/80">
                    <div className="flex gap-2.5 items-start">
                      <MapPin className="h-3.5 w-3.5 text-luxury-gold mt-0.5 shrink-0" />
                      <div>
                        <p>{office.address}</p>
                        <p className="text-soft-gray/60">{office.cityState}</p>
                      </div>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Phone className="h-3.5 w-3.5 text-luxury-gold shrink-0" />
                      <a href={`tel:${office.phone}`} className="hover:text-luxury-gold transition-colors">{office.phone}</a>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Clock className="h-3.5 w-3.5 text-luxury-gold shrink-0" />
                      <p className="text-soft-gray/70">{office.hours}</p>
                    </div>
                  </div>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-luxury-gold-muted hover:text-luxury-gold transition-colors font-semibold"
                  >
                    Get Directions <ExternalLink className="h-3 w-3" />
                  </a>
                </GlassCard>
              ))}
            </div>
          </motion.div>

        </div>
      </main>
      <Footer />
    </>
  );
}
