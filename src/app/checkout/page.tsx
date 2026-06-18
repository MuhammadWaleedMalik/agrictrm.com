"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import Link from "next/link";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "basic";
  const { user, refreshUser, loading } = useAuth();

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        toast.error("Please login to proceed to checkout");
        router.replace(`/login?redirect=/checkout?plan=${plan}`);
      } else if (user.role === "admin") {
        toast.error("Admins cannot buy user packages");
        router.replace("/admin/dashboard");
      }
    }
  }, [user, loading, router, plan]);

  // Pricing plans definition for checkout summary
  const planDetails: { [key: string]: { name: string; price: number; features: string[] } } = {
    basic: {
      name: "Basic",
      price: 30,
      features: ["1 Trader License", "Physical Trade Capture", "Basic Mark-to-Market P&L"],
    },
    standard: {
      name: "Standard",
      price: 50,
      features: ["5 Active Trader Licenses", "Multi-Currency Hedging", "Real-Time Exposure & Risk"],
    },
    premium: {
      name: "Premium",
      price: 100,
      features: ["Unlimited Trader Licenses", "Custom ERP Integrations", "Single-Tenant Container"],
    },
  };

  const selectedPlan = planDetails[plan.toLowerCase()] || planDetails.basic;

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    // Format card number as xxxx xxxx xxxx xxxx
    const matches = value.match(/\d{1,4}/g);
    setCardNumber(matches ? matches.join(" ") : value);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 4) {
      setCardCvc(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardName.trim()) return toast.error("Cardholder name is required");
    if (cardNumber.replace(/\s/g, "").length !== 16) return toast.error("Please enter a valid 16-digit card number");
    if (cardExpiry.length !== 5) return toast.error("Please enter expiry in MM/YY format");
    if (cardCvc.length < 3) return toast.error("Please enter a valid CVC");

    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageName: selectedPlan.name,
          cardName,
          cardNumber: cardNumber.replace(/\s/g, ""), // strip spaces for backend saving
          cardExpiry,
          cardCvc,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Checkout failed");
      } else {
        toast.success(`Plan ${selectedPlan.name} purchased successfully!`);
        await refreshUser();
        router.push("/pricing");
      }
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <i className="fas fa-spinner fa-spin text-4xl text-[#FF9500]"></i>
          <p className="text-sm font-semibold tracking-wider uppercase text-slate-400">Loading Checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#FF9500,transparent_30%)] opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Link href="/pricing" className="text-[#FF9500] hover:underline flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
            <i className="fas fa-arrow-left"></i> Back to pricing
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black mt-4 tracking-tight">Checkout Secure Network</h1>
          <p className="text-slate-400 text-sm mt-1">Complete your subscription transaction. Testing mode is active.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Checkout Card Form (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900 border border-white/5 p-6 sm:p-10 rounded-2xl shadow-xl space-y-6">
            <h2 className="text-xl font-bold text-white border-b border-white/5 pb-4">Payment Information</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Cardholder Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Cardholder Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-505">
                    <i className="fas fa-user text-sm" />
                  </span>
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-slate-950 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
                  />
                </div>
              </div>

              {/* Card Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Card Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                    <i className="fas fa-credit-card text-sm" />
                  </span>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="4111 2222 3333 4444"
                    className="w-full bg-slate-950 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600"
                  />
                </div>
              </div>

              {/* Expiry and CVC */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    required
                    value={cardExpiry}
                    onChange={handleExpiryChange}
                    placeholder="MM/YY"
                    className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600 text-center"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                    CVC / CVV
                  </label>
                  <input
                    type="password"
                    required
                    value={cardCvc}
                    onChange={handleCvcChange}
                    placeholder="•••"
                    className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#FF9500] transition-colors placeholder-slate-600 text-center"
                  />
                </div>
              </div>

              {/* Terms Warning */}
              <p className="text-slate-500 text-xs leading-relaxed">
                By clicking pay, you authorize AgriCTRM to simulate card charge actions. This is a testing workspace and no real currencies are exchanged. Credentials are saved locally on the backend.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg text-sm font-extrabold uppercase tracking-wider text-white bg-[#FF9500] hover:bg-[#E08500] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors shadow-lg shadow-orange-500/20 active:scale-98 cursor-pointer disabled:opacity-55"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <i className="fas fa-spinner fa-spin"></i> Processing payment...
                  </span>
                ) : (
                  `Pay $${selectedPlan.price} USD`
                )}
              </button>
            </form>
          </div>

          {/* Order Summary (5 Cols) */}
          <div className="lg:col-span-5 bg-slate-900 border border-white/5 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-white/5 pb-3">Subscription Details</h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-slate-950 p-4 rounded-xl border border-white/5">
                <div>
                  <h4 className="font-extrabold text-[#FF9500]">{selectedPlan.name} Plan</h4>
                  <p className="text-xs text-slate-400 mt-1">Commodity Operations Suite</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black">${selectedPlan.price}</span>
                  <span className="text-slate-500 text-xs block">USD / mo</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Included features:</span>
                <ul className="space-y-2">
                  {selectedPlan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-350 text-[13px]">
                      <i className="fas fa-check text-[#FF9500] text-[10px]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="h-px bg-white/5 my-4" />

              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-slate-400">Subtotal:</span>
                <span>${selectedPlan.price}.00 USD</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-slate-400">Tax / VAT (0%):</span>
                <span>$0.00 USD</span>
              </div>
              <div className="flex justify-between items-center text-lg font-black border-t border-white/5 pt-3">
                <span>Total Due:</span>
                <span className="text-[#FF9500]">${selectedPlan.price}.00 USD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <i className="fas fa-spinner fa-spin text-4xl text-[#FF9500]"></i>
          <p className="text-sm font-semibold tracking-wider uppercase text-slate-400">Loading Page...</p>
        </div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}

