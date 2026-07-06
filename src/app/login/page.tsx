"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ShieldAlert, Loader2, KeyRound } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.string().min(1, "Please select an account role"),
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [errorMsg, setErrorMsg] = useState("");

  // Login Form
  const {
    register: loginReg,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors, isSubmitting: loginSubmitting },
    reset: resetLogin,
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  // Register Form
  const {
    register: registerReg,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: registerErrors, isSubmitting: registerSubmitting },
    reset: resetRegister,
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "Client" },
  });

  const onLogin = async (data: LoginValues) => {
    setErrorMsg("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const resData = await res.json();

      if (resData.success) {
        const { role } = resData.user;
        resetLogin();
        // Route according to RBAC role
        if (role === "Client") {
          router.push("/portal/dashboard");
        } else {
          router.push("/admin/dashboard");
        }
      } else {
        setErrorMsg(resData.message || "Invalid email or password");
      }
    } catch {
      setErrorMsg("Failed to communicate with servers.");
    }
  };

  const onRegister = async (data: RegisterValues) => {
    setErrorMsg("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const resData = await res.json();

      if (resData.success) {
        setActiveTab("login");
        resetRegister();
        setErrorMsg("");
      } else {
        setErrorMsg(resData.message || "Registration failed");
      }
    } catch {
      setErrorMsg("Failed to communicate with servers.");
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-rich-black pt-32 pb-20 relative overflow-hidden font-sans">
        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-luxury-gold/5 blur-[120px] pointer-events-none" />

        <div className="max-w-md mx-auto px-6 relative z-10">
          <GlassCard className="p-8 border border-luxury-gold/15">
            
            {/* Header branding */}
            <div className="text-center mb-8 space-y-2">
              <KeyRound className="h-8 w-8 text-luxury-gold mx-auto" />
              <h2 className="font-serif text-2xl text-warm-white">
                Vanguard Authorization
              </h2>
              <p className="text-[10px] text-soft-gray/50 uppercase tracking-widest">
                Access encrypted dashboard pipelines
              </p>
            </div>

            {/* Tabs selector */}
            <div className="flex border-b border-soft-gray/10 mb-6">
              <button
                onClick={() => { setActiveTab("login"); setErrorMsg(""); }}
                className={`flex-1 pb-2.5 text-xs uppercase tracking-widest font-semibold cursor-pointer ${
                  activeTab === "login"
                    ? "text-luxury-gold border-b-2 border-luxury-gold"
                    : "text-soft-gray/50 hover:text-soft-gray"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setActiveTab("register"); setErrorMsg(""); }}
                className={`flex-1 pb-2.5 text-xs uppercase tracking-widest font-semibold cursor-pointer ${
                  activeTab === "register"
                    ? "text-luxury-gold border-b-2 border-luxury-gold"
                    : "text-soft-gray/50 hover:text-soft-gray"
                }`}
              >
                Register
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/35 text-[11px] text-red-400 mb-5 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                {errorMsg}
              </div>
            )}

            {/* Login Tab */}
            {activeTab === "login" && (
              <form onSubmit={handleLoginSubmit(onLogin)} className="space-y-6">
                <Input
                  label="Email Address"
                  type="email"
                  error={loginErrors.email?.message}
                  {...loginReg("email")}
                />
                <Input
                  label="Password"
                  type="password"
                  error={loginErrors.password?.message}
                  {...loginReg("password")}
                />
                <Button variant="primary" type="submit" className="w-full py-3" disabled={loginSubmitting}>
                  {loginSubmitting ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : "Access Dashboard"}
                </Button>
              </form>
            )}

            {/* Register Tab */}
            {activeTab === "register" && (
              <form onSubmit={handleRegisterSubmit(onRegister)} className="space-y-6">
                <Input
                  label="Full Name"
                  error={registerErrors.name?.message}
                  {...registerReg("name")}
                />
                <Input
                  label="Email Address"
                  type="email"
                  error={registerErrors.email?.message}
                  {...registerReg("email")}
                />
                <Input
                  label="Password"
                  type="password"
                  error={registerErrors.password?.message}
                  {...registerReg("password")}
                />

                {/* Role selection for easy testing of RBAC */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-soft-gray/60 font-semibold">
                    System Role Allocation
                  </label>
                  <select
                    {...registerReg("role")}
                    className="bg-slate-charcoal/20 border-b border-soft-gray/20 py-2.5 px-0 text-xs text-warm-white focus:outline-none focus:border-luxury-gold"
                  >
                    <option className="bg-rich-black" value="Client">Client</option>
                    <option className="bg-rich-black" value="SuperAdmin">Super Admin (Access Admin Panel)</option>
                    <option className="bg-rich-black" value="Attorney">Attorney (Access Admin Panel)</option>
                  </select>
                  {registerErrors.role && (
                    <span className="text-red-400 text-xs">{registerErrors.role.message}</span>
                  )}
                </div>

                <Button variant="primary" type="submit" className="w-full py-3" disabled={registerSubmitting}>
                  {registerSubmitting ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : "Register Profile"}
                </Button>
              </form>
            )}

          </GlassCard>
        </div>
      </main>

      <Footer />
    </>
  );
}
