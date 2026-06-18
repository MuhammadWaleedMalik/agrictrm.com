"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

function LoginContent() {
  const { user, login, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") {
        router.replace("/admin/dashboard");
      } else {
        router.replace(redirect);
      }
    }
  }, [user, loading, router, redirect]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      return toast.error("Please fill in all fields");
    }

    setSubmitting(true);
    const success = await login(email, password);
    setSubmitting(false);

    if (success) {
      // Let's refetch or allow the useEffect to redirect
      // Wait, we can explicitly route here too
      // But user object will update and useEffect will run. Let's do it here just in case:
      const response = await fetch("/api/auth/me");
      const data = await response.json();
      if (data.authenticated && data.user) {
        if (data.user.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push(redirect);
        }
      }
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

      <div className="max-w-md w-full space-y-8 bg-slate-900/60 backdrop-blur-xl border border-white/5 p-8 sm:p-10 rounded-2xl shadow-2xl relative">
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
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Welcome back! Please enter your details.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md shadow-sm">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gmail.com or user@example.com"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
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
                  <i className="fas fa-spinner fa-spin"></i> Logging in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-2">
          <p className="text-sm text-slate-400">
            Don't have an account yet?{" "}
            <Link href="/signup" className="font-bold text-[#FF9500] hover:underline">
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <i className="fas fa-spinner fa-spin text-4xl text-[#FF9500]"></i>
          <p className="text-sm font-semibold tracking-wider uppercase text-slate-400">Loading Page...</p>
        </div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}

