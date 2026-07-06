"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ShieldCheck, Calendar, Clock, Loader2, Sparkles } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Input, TextArea } from "@/components/ui/Input";

const formSchema = z.object({
  clientName: z.string().min(2, "Name must be at least 2 characters"),
  clientEmail: z.string().email("Invalid email address"),
  clientPhone: z.string().min(5, "Phone number is too short"),
  practiceArea: z.string().min(1, "Please select a practice group"),
  attorneyId: z.string().optional(),
  date: z.string().min(1, "Please select an appointment date"),
  timeSlot: z.string().min(1, "Please select a time slot"),
  caseDescription: z.string().min(10, "Provide a case description (min 10 chars)"),
  fileAttachmentUrl: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const TIME_SLOTS = ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"];

const ATTORNEYS = [
  { id: "vance", name: "Alexander Vance, Esq. (Civil Litigation)" },
  { id: "sterling", name: "Evelyn Sterling (Cyber Defense & IP)" },
  { id: "thorne", name: "Marcus Thorne (Corporate M&A)" },
];

export default function BookPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      practiceArea: "",
      attorneyId: "",
      date: "",
      timeSlot: "",
      fileAttachmentUrl: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setServerError("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();
      if (responseData.success) {
        setIsSuccess(true);
        reset();
        setSelectedDate("");
        setSelectedSlot("");
      } else {
        setServerError(responseData.message || "Failed to schedule appointment");
      }
    } catch {
      setServerError("Server communication failure. Please try again.");
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSelectedDate(val);
    setValue("date", val, { shouldValidate: true });
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
    setValue("timeSlot", slot, { shouldValidate: true });
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-20 relative overflow-hidden font-sans">
        {/* Glow decorative spot */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luxury-gold/5 blur-[150px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12 space-y-4">
            <span className="text-xs uppercase tracking-widest text-luxury-gold font-bold">
              Secure Counsel Registration
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-warm-white">
              Schedule Initial Consultation
            </h1>
            <p className="text-soft-gray/70 text-sm max-w-xl mx-auto leading-relaxed">
              Register your conflict matter. Initial intake flat fee of $250 is fully credited to your retainer ledger upon formal engagement.
            </p>
          </div>

          <GlassCard className="p-8 md:p-12 relative overflow-hidden">
            {/* Header branding */}
            <div className="border-b border-luxury-gold/15 pb-6 mb-8 flex justify-between items-center text-[10px] uppercase tracking-widest text-soft-gray/50">
              <span className="flex items-center gap-1.5 text-luxury-gold font-semibold">
                <ShieldCheck className="h-4 w-4" />
                Encrypted Submission
              </span>
              <span>Ledger: Vanguard LLP</span>
            </div>

            {isSuccess ? (
              <div className="text-center py-12 space-y-6 animate-fadeIn">
                <div className="mx-auto h-16 w-16 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-warm-white">
                  Intake Retainer Confirmed
                </h3>
                <p className="text-sm text-soft-gray/80 max-w-md mx-auto leading-relaxed">
                  Your case review request has been logged. An email invoice outlining meeting coordinates and counsel profile has been dispatched to your mailbox.
                </p>
                <div className="pt-4">
                  <Button variant="secondary" onClick={() => setIsSuccess(false)}>
                    Schedule Another Intake
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {serverError && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 text-xs text-red-400">
                    {serverError}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Practice Area selector */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-soft-gray/60 font-semibold">
                      Practice Group
                    </label>
                    <select
                      {...register("practiceArea")}
                      className="bg-slate-charcoal/20 border-b border-soft-gray/20 py-2.5 px-0 text-xs text-warm-white focus:outline-none focus:border-luxury-gold"
                    >
                      <option className="bg-rich-black" value="">
                        Select specialty area
                      </option>
                      <option className="bg-rich-black" value="Corporate & Venture M&A">
                        Corporate &amp; Venture M&amp;A
                      </option>
                      <option className="bg-rich-black" value="High-Stakes Civil Litigation">
                        High-Stakes Civil Litigation
                      </option>
                      <option className="bg-rich-black" value="Cybersecurity & Data Privacy">
                        Cybersecurity &amp; Data Privacy
                      </option>
                      <option className="bg-rich-black" value="Intellectual Property & Patents">
                        Intellectual Property &amp; Patents
                      </option>
                    </select>
                    {errors.practiceArea && (
                      <span className="text-red-400 text-xs mt-1">{errors.practiceArea.message}</span>
                    )}
                  </div>

                  {/* Attorney Selector */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-soft-gray/60 font-semibold">
                      Preferred Counsel (Optional)
                    </label>
                    <select
                      {...register("attorneyId")}
                      className="bg-slate-charcoal/20 border-b border-soft-gray/20 py-2.5 px-0 text-xs text-warm-white focus:outline-none focus:border-luxury-gold"
                    >
                      <option className="bg-rich-black" value="">
                        Select Counsel
                      </option>
                      {ATTORNEYS.map((att) => (
                        <option className="bg-rich-black" key={att.id} value={att.id}>
                          {att.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  {/* Date Picker */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-soft-gray/60 font-semibold flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-luxury-gold" />
                      Intake Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={handleDateChange}
                      min={new Date().toISOString().split("T")[0]}
                      className="bg-slate-charcoal/20 border-b border-soft-gray/20 py-2.5 px-0 text-xs text-warm-white focus:outline-none focus:border-luxury-gold"
                    />
                    {errors.date && (
                      <span className="text-red-400 text-xs mt-1">{errors.date.message}</span>
                    )}
                  </div>

                  {/* Time Slots */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-soft-gray/60 font-semibold flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-luxury-gold" />
                      Available Retainer Slots
                    </label>
                    <div className="grid grid-cols-2 gap-3 pt-1.5">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => handleSlotSelect(slot)}
                          className={`py-2 px-3 border text-xs text-center cursor-pointer transition-all duration-300 ${
                            selectedSlot === slot
                              ? "bg-luxury-gold text-rich-black font-semibold border-luxury-gold"
                              : "bg-slate-charcoal/10 border-soft-gray/10 text-soft-gray hover:border-luxury-gold/50"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {errors.timeSlot && (
                      <span className="text-red-400 text-xs mt-1">{errors.timeSlot.message}</span>
                    )}
                  </div>
                </div>

                {/* Form Inputs (Floating labels) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  <Input
                    label="Full Name"
                    error={errors.clientName?.message}
                    {...register("clientName")}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    error={errors.clientEmail?.message}
                    {...register("clientEmail")}
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    error={errors.clientPhone?.message}
                    {...register("clientPhone")}
                  />
                </div>

                {/* Description */}
                <TextArea
                  label="Outline of Legal Conflict &amp; Opposing Parties"
                  error={errors.caseDescription?.message}
                  {...register("caseDescription")}
                />

                {/* Submit button */}
                <div className="pt-4 border-t border-luxury-gold/15 flex flex-col md:flex-row justify-between items-center gap-6">
                  <p className="text-[10px] text-soft-gray/40 leading-normal max-w-md">
                    * By pressing Schedule Retainer, you agree that initial communications do not formulate formal representation until a conflict check is approved and a representation letter is executed.
                  </p>
                  <Button variant="primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Scheduling Retainer...
                      </span>
                    ) : (
                      "Schedule Retainer"
                    )}
                  </Button>
                </div>
              </form>
            )}
          </GlassCard>
        </div>
      </main>

      <Footer />
    </>
  );
}
