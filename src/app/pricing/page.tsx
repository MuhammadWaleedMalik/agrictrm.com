"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function PricingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [tradeVolume, setTradeVolume] = useState<number>(250); // in contracts per month

  const plans = [
    {
      name: "Basic",
      price: 30,
      description: "Ideal for small independent crop merchants and regional exporters.",
      features: [
        "1 Trader License",
        "Physical Trade Capture",
        "Basic Mark-to-Market P&L",
        "Standard soft commodity support",
        "24/5 Email Assistance",
        "Secure cloud backup"
      ],
      cta: "Start Free Trial",
      icon: "fa-seedling",
      badge: null
    },
    {
      name: "Standard",
      price: 50,
      description: "Perfect for growing mid-sized trading houses and cooperatives.",
      features: [
        "5 Active Trader Licenses",
        "Multi-Currency Hedging Modules",
        "Real-Time Risk Limits & Exposure",
        "Automated Laytime Demurrage",
        "Custom Broker API Feeds (1 Connection)",
        "24/5 Live Chat Support",
        "Shared tenant database"
      ],
      cta: "Go Standard",
      icon: "fa-wheat-awn",
      badge: "Most Popular"
    },
    {
      name: "Premium",
      price: 100,
      description: "Designed for international tier-1 enterprises and shipping houses.",
      features: [
        "Unlimited Trader Licenses",
        "Custom ERP Integrations",
        "Unrestricted API Broker Connections",
        "Single-Tenant Isolated Container",
        "Dedicated Account SLA Manager",
        "24/7 Priority Emergency Support",
        "Custom Laytime Demurrage Configs",
        "Custom add-ons deployment"
      ],
      cta: "Get Enterprise Power",
      icon: "fa-crown",
      badge: "Enterprise Choice"
    }
  ];

  // Recalculate billing values
  const getDisplayPrice = (monthlyPrice: number) => {
    if (billingCycle === "annually") {
      // 20% discount on annual subscriptions
      return Math.round(monthlyPrice * 0.8);
    }
    return monthlyPrice;
  };

  // Simulated ROI Calculation
  const hoursSavedPerContract = 1.5;
  const estimatedHourlyWage = 45; // in USD
  const calculatedSavings = Math.round(tradeVolume * hoursSavedPerContract * estimatedHourlyWage);

  return (
    <div className="flex flex-col bg-[#F4F6F8] min-h-screen font-sans">
      
      {/* Premium Hero Banner */}
      <section className="bg-gradient-to-r from-[#1A1C1E] via-[#232A31] to-[#2D353F] text-white py-16 sm:py-24 relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#FF9500,transparent_45%)] opacity-15" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.4))]" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex justify-center items-center gap-2 text-slate-400 text-xs sm:text-[13px] mb-4 font-medium uppercase tracking-wider">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-600">/</span>
            <span className="text-[#FF9500]">Pricing Plans</span>
          </nav>
          
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Transparent Pricing Built for <br className="hidden sm:inline" />
            <span className="text-[#FF9500]">Commodity Professionals</span>
          </h1>
          <p className="text-slate-300 text-[15px] sm:text-[17px] mt-4 leading-relaxed max-w-2xl mx-auto font-light">
            Choose the plan that matches your business scale. No hidden fees. Simplify contract capture, logistics, and real-time risk.
          </p>

          {/* Monthly / Annual Toggle Switch */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <span className={`text-[14px] font-bold ${billingCycle === "monthly" ? "text-white" : "text-slate-400"}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "annually" : "monthly")}
              className="w-14 h-8 bg-white/10 rounded-full p-1 transition-colors duration-200 border border-white/10 cursor-pointer relative"
              aria-label="Toggle Billing Cycle"
            >
              <div 
                className={`w-6 h-6 bg-[#FF9500] rounded-full shadow-md transition-transform duration-200 ${
                  billingCycle === "annually" ? "translate-x-6" : ""
                }`} 
              />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-[14px] font-bold ${billingCycle === "annually" ? "text-white" : "text-slate-400"}`}>
                Annual Billing
              </span>
              <span className="bg-[#FF9500]/20 text-[#FF9500] border border-[#FF9500]/30 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded">
                Save 20%
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan) => {
              const displayPrice = getDisplayPrice(plan.price);
              const isPopular = plan.name === "Standard";
              
              return (
                <div 
                  key={plan.name}
                  className={`bg-white rounded-2xl border transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                    isPopular 
                      ? "border-[#FF9500] shadow-xl lg:scale-105 z-10" 
                      : "border-slate-200 hover:border-slate-350 shadow-sm hover:shadow-md"
                  }`}
                >
                  {/* Decorative popular badge */}
                  {plan.badge && (
                    <div className="absolute top-0 right-0 bg-[#FF9500] text-white text-[11px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
                      {plan.badge}
                    </div>
                  )}

                  {/* Top segment */}
                  <div className="p-8 sm:p-10">
                    <div className="flex items-center gap-3">
                      <div className={`h-11 w-11 rounded-xl flex items-center justify-center text-[18px] ${
                        isPopular ? "bg-[#FF9500]/15 text-[#FF9500]" : "bg-slate-100 text-slate-500"
                      }`}>
                        <i className={`fas ${plan.icon}`} />
                      </div>
                      <h3 className="text-[20px] font-black text-slate-900">{plan.name}</h3>
                    </div>

                    <p className="text-[13px] text-slate-500 leading-relaxed mt-4 min-h-[40px]">
                      {plan.description}
                    </p>

                    {/* Price banner */}
                    <div className="mt-6 flex items-baseline gap-1 text-slate-900">
                      <span className="text-[20px] font-extrabold text-slate-500">$</span>
                      <span className="text-5xl font-black tracking-tight">{displayPrice}</span>
                      <span className="text-[14px] text-slate-500 font-bold ml-1">USD</span>
                      <span className="text-[13px] text-slate-400 font-medium ml-1">/ month</span>
                    </div>

                    <div className="h-px bg-slate-100 my-6" />

                    {/* Features list */}
                    <ul className="space-y-3.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-[13.5px] text-slate-650">
                          <i className="fas fa-check text-[#FF9500] text-[11px] mt-1" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom CTA segment */}
                  <div className="p-8 sm:p-10 pt-0">
                    <button
                      onClick={() => setSelectedPlan(plan.name)}
                      className={`w-full text-center py-3.5 rounded-lg text-sm font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                        isPopular
                          ? "bg-[#FF9500] hover:bg-[#E08500] text-white shadow-lg shadow-orange-500/20 active:scale-97"
                          : "bg-slate-150 hover:bg-slate-200 text-slate-800 active:scale-97"
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Savings / ROI Calculator Section */}
      <section className="bg-slate-900 text-white py-16 sm:py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#FF9500,transparent_35%)] opacity-10" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="bg-[#FF9500]/15 text-[#FF9500] border border-[#FF9500]/30 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block">
              Interactive ROI Tool
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
              Calculate Your Estimated <br className="hidden sm:inline" />
              <span className="text-[#FF9500]">AgriCTRM Savings</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-slate-400 font-light">
              By replacing legacy spreadsheets with automated contract logging, laytime tracking, and risk exposures, AgriCTRM dramatically cuts down operational overhead hours.
            </p>
          </div>

          {/* Calculator Card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto text-left space-y-6">
            <div>
              <label htmlFor="contracts-range" className="block text-[14px] font-bold text-slate-300 mb-2">
                Estimated Monthly Trade Volume: <span className="text-[#FF9500] font-black text-base ml-1">{tradeVolume} contracts</span>
              </label>
              <input
                id="contracts-range"
                type="range"
                min="10"
                max="1000"
                step="10"
                value={tradeVolume}
                onChange={(e) => setTradeVolume(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FF9500]"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono mt-1">
                <span>10 Contracts</span>
                <span>500 Contracts</span>
                <span>1,000 Contracts</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Total Hours Saved / Month</span>
                <div className="text-3xl font-black text-[#FF9505]">
                  {Math.round(tradeVolume * hoursSavedPerContract)} hours
                </div>
                <p className="text-xs text-slate-500">Based on a 1.5-hour saving per contract execution lifecycle.</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Estimated Value Gains / Month</span>
                <div className="text-3xl font-black text-[#FF9505]">
                  ${calculatedSavings.toLocaleString()} USD
                </div>
                <p className="text-xs text-slate-500">Based on an average industry desk operating cost of $45/hour.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plan-Selection Confirmation Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <i className="fas fa-xmark text-lg" />
            </button>

            <div className="text-center space-y-4">
              <div className="h-14 w-14 rounded-full bg-[#FF9500]/10 text-[#FF9500] flex items-center justify-center text-2xl mx-auto">
                <i className="fas fa-check-circle" />
              </div>

              <h4 className="text-[20px] font-black text-slate-900">
                Confirm {selectedPlan} Selection
              </h4>
              <p className="text-[13.5px] text-slate-500 leading-relaxed">
                You have chosen the <strong className="text-slate-900">{selectedPlan} Plan</strong> on a <strong className="text-slate-900">{billingCycle} basis</strong>. Let's redirect you to our secure checkout network.
              </p>

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    if (!user) {
                      toast.error("Please login or sign up to purchase a package");
                      router.push(`/login?redirect=/pricing`);
                      return;
                    }
                    if (user.role === "admin") {
                      toast.error("Administrators cannot buy packages");
                      setSelectedPlan(null);
                      return;
                    }
                    router.push(`/checkout?plan=${selectedPlan.toLowerCase()}`);
                  }}
                  className="w-full text-center bg-[#FF9500] hover:bg-[#E08500] text-white py-3 rounded-lg text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer shadow-md"
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-lg text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
