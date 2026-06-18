"use client";

import { useState, useEffect, Suspense } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

function SignupContent() {
  const { user, signup, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace(redirect);
    }
  }, [user, loading, router, redirect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name.trim()) return toast.error("Username is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");
    if (!formData.fullName.trim()) return toast.error("Full name is required");
    if (!formData.age) return toast.error("Age is required");
    if (Number(formData.age) <= 0) return toast.error("Please enter a valid age");

    setSubmitting(true);
    const success = await signup({
      ...formData,
      age: Number(formData.age),
    });
    setSubmitting(false);

    if (success) {
      router.push(redirect);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <i className="fas fa-spinner fa-spin text-4xl text-[#FF9500]"></i>
          <p className="text-sm font-semibold tracking-wider uppercase text-slate-400">Loading Session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#FF9500,transparent_30%)] opacity-10 pointer-events-none" />
      
      <div className="max-w-xl w-full space-y-8 bg-slate-900/60 backdrop-blur-xl border border-white/5 p-8 sm:p-10 rounded-2xl shadow-2xl relative">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <span className="bg-[#FF9500] text-white px-2.5 py-1 rounded text-[16px] font-black tracking-tighter">
              Agri
            </span>
            <span className="text-white text-[19px] font-black tracking-tight">
              CTRM
            </span>
          </Link>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Join the modern commodity trade and risk management ecosystem
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Username */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Username / Display Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. jdoe"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john.doe@example.com"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="password font-semibold" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
              />
            </div>

            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
              />
            </div>

            {/* Age */}
            <div className="space-y-1.5">
              <label htmlFor="age" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Age
              </label>
              <input
                id="age"
                name="age"
                type="number"
                required
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g. 28"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
              />
            </div>

            {/* Experience Level */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="experience" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Experience Level
              </label>
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors cursor-pointer"
              >
                <option value="" disabled>Select experience level</option>
                <option value="Junior (0-2 years)">Junior (0-2 years)</option>
                <option value="Intermediate (2-5 years)">Intermediate (2-5 years)</option>
                <option value="Senior (5+ years)">Senior (5+ years)</option>
              </select>
            </div>

            {/* Professional Description */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="description" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Professional Description / Bio
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                placeholder="Describe your current trading, logistics, or risk oversight background..."
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600 resize-none"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-lg text-sm font-extrabold uppercase tracking-wider text-white bg-[#FF9500] hover:bg-[#E08500] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors shadow-lg shadow-orange-500/20 active:scale-98 cursor-pointer disabled:opacity-55"
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <i className="fas fa-spinner fa-spin"></i> Creating Account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-2">
          <p className="text-sm text-slate-400">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-[#FF9500] hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <i className="fas fa-spinner fa-spin text-4xl text-[#FF9500]"></i>
          <p className="text-sm font-semibold tracking-wider uppercase text-slate-400">Loading Page...</p>
        </div>
      </div>
    }>
      <SignupContent />
    </Suspense>
  );
}

