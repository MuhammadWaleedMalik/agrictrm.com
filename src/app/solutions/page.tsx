"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function SolutionsPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [accessCode, setAccessCode] = useState("");
  const [authError, setAuthError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("trade");

  // Restore session from localStorage if applicable
  useEffect(() => {
    const session = localStorage.getItem("agrictrm_solutions_auth");
    if (session === "authorized") {
      setIsUnlocked(true);
    }
  }, []);

  const handleAuthentication = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError(false);

    // Simulated verification delay
    setTimeout(() => {
      if (accessCode.trim().toLowerCase() === "agri123" || accessCode.trim().toLowerCase() === "demo") {
        setIsUnlocked(true);
        localStorage.setItem("agrictrm_solutions_auth", "authorized");
      } else {
        setAuthError(true);
      }
      setIsLoading(false);
    }, 700);
  };

  const handleDemoBypass = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsUnlocked(true);
      localStorage.setItem("agrictrm_solutions_auth", "authorized");
      setIsLoading(false);
    }, 400);
  };

  const handleLogOut = () => {
    setIsUnlocked(false);
    localStorage.removeItem("agrictrm_solutions_auth");
    setAccessCode("");
  };

  // Commodity features
  const commodityFeatures = [
    {
      title: "Sugar CTRM",
      image: "https://www.agiboo.com/wp-content/uploads/2021/08/victoria-priessnitz-IPuuhSmsFIc-unsplash-1024x683.jpg",
      description: "Manage sugar physical contracts, pricing differentials, futures matching, and logistics demurrage rules."
    },
    {
      title: "Cocoa CTRM",
      image: "https://www.agiboo.com/wp-content/uploads/2021/06/fresh-cocoa-pods-hand-1024x683.jpg",
      description: "Support physical cocoa beans & butter hedging, moisture weight shrink coefficients, and bag tracking."
    },
    {
      title: "Coffee CTRM",
      image: "https://www.agiboo.com/wp-content/uploads/2021/07/katya-austin-Adg9B8NTxj0-unsplash-1024x683.jpg",
      description: "Audit coffee lot sampling grades, terminal market arbitrage, exchange deliveries, and certified inventories."
    },
    {
      title: "Grains CTRM",
      image: "https://www.agiboo.com/wp-content/uploads/2021/08/paz-arando-zwZusrYAGoM-unsplash-1024x678.jpg",
      description: "Streamline bulk grains shipping voyages, barge logistics, quality adjustments, and silo allocation journals."
    }
  ];

  // Client logos
  const clientLogos = [
    { src: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-touton-greytone.jpg", alt: "Touton Coffee" },
    { src: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-rcm-agroup-greytone.png", alt: "RCMA Group" },
    { src: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-daarnhouwer-greytone.png", alt: "Daarnhouwer" },
    { src: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-tereos-greytone.png", alt: "Tereos Logo" },
    { src: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-hottlet-greytone.png", alt: "Hottlet Sugar" }
  ];

  // If page is locked, show the Security Gateway overlay
  if (!isUnlocked) {
    return (
      <div className="flex-1 flex flex-col bg-[#111315] min-h-screen font-sans justify-center items-center px-4 relative overflow-hidden">
        {/* Abstract background graphics */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FF9500]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FF9500]/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Security Box */}
        <div className="max-w-md w-full bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 sm:p-10 shadow-2xl space-y-6 relative z-10">
          
          <div className="text-center space-y-3">
            {/* Padlock Icon */}
            <div className="h-16 w-16 bg-[#FF9500]/10 text-[#FF9500] border border-[#FF9500]/25 rounded-full flex items-center justify-center text-2xl mx-auto shadow-sm">
              <i className="fas fa-lock" />
            </div>
            
            <h2 className="text-2xl font-black text-white tracking-tight">Protected Infrastructure</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              You are attempting to access the confidential <strong>AgriCTRM Commodity Solutions &amp; Modules</strong>. Authorized credentials or sandbox keys are required.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleAuthentication} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="passcode-input" className="block text-xs font-bold text-slate-300 uppercase tracking-widest">
                Enter Security Key
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <i className="fas fa-key text-[13px]" />
                </span>
                <input
                  id="passcode-input"
                  type="password"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="e.g. agri123"
                  className="w-full pl-10 pr-4 py-3 bg-[#1A1C1E] border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9500] transition-colors"
                  required
                />
              </div>
            </div>

            {/* Error messaging */}
            {authError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-2">
                <i className="fas fa-circle-exclamation" />
                Invalid code. Try using: <code className="text-white bg-white/10 px-1.5 py-0.5 rounded">agri123</code>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FF9500] hover:bg-[#E08500] text-white py-3.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg shadow-orange-500/10 active:scale-97 disabled:opacity-50 disabled:pointer-events-none"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="fas fa-circle-notch animate-spin" />
                  Verifying Scope...
                </span>
              ) : (
                "Authorize Session"
              )}
            </button>
          </form>

          {/* Quick Demo Bypass */}
          <div className="pt-4 border-t border-white/5 text-center">
            <button
              onClick={handleDemoBypass}
              disabled={isLoading}
              className="text-xs text-slate-400 hover:text-white underline cursor-pointer transition-colors"
            >
              Or click here to autofill Demo credentials
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-[#F8F9FA] min-h-screen font-sans">
      
      {/* Floating auth status bar */}
      <div className="bg-emerald-900/90 text-emerald-300 border-b border-emerald-500/20 px-4 py-2 text-xs font-bold flex justify-between items-center z-40 sticky top-20 backdrop-blur-sm">
        <span className="flex items-center gap-2">
          <i className="fas fa-circle-check text-emerald-400" />
          Secure Session Active: Enterprise Access Level Granted
        </span>
        <button 
          onClick={handleLogOut}
          className="bg-emerald-500/20 hover:bg-emerald-500/30 text-white px-3 py-1 rounded text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
        >
          Disconnect
        </button>
      </div>

      {/* Premium Hero Section */}
      <section className="relative w-full min-h-[450px] bg-gradient-to-r from-[#1A1C1E] via-[#232A31] to-[#2D353F] text-white py-16 sm:py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#FF9500,transparent_45%)] opacity-15" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.5))]" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-slate-400 text-xs sm:text-[13px] mb-4 font-medium uppercase tracking-wider">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-600">/</span>
            <span className="text-[#FF9500]">Solutions</span>
          </nav>
          
          <div className="max-w-3xl">
            <span className="bg-[#FF9500]/15 text-[#FF9500] border border-[#FF9500]/30 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-4">
              Next-Gen CTRM
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              AgriCTRM Software Solutions <br />
              <span className="text-[#FF9500]">Designed by Traders, for Traders</span>
            </h1>
            <p className="text-slate-300 text-[15px] sm:text-[17px] mt-4 leading-relaxed max-w-2xl font-light">
              AgriCTRM is our flagship CTRM software solution. It supports trading management as well as financial risk management from the same source of data and within the same easily accessible cloud application.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction text block */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            A Powerful and Agile Software Platform for <br />
            <span className="text-[#FF9500]">Commodity Trade &amp; Risk Management</span>
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed font-light max-w-3xl mx-auto">
            AgriCTRM's modular structure allows you to implement an end-to-end solution or to select individual functions to implement only what you need. It is not just the next generation of CTRM systems, but a solution that truly meets all technical as well as business needs for anyone working in the trade business.
          </p>
          <div className="pt-2">
            <Link href="/demo" className="inline-flex items-center justify-center bg-[#FF9500] hover:bg-[#E08500] text-white px-7 py-3.5 rounded-lg text-sm font-extrabold uppercase tracking-wider transition-colors shadow-md">
              Book a Free System Walkthrough
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Capabilities Selector (Interactive Tabs) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/60">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF9500]">Platform Capabilities</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Interactive System Architecture
            </h2>
          </div>

          {/* Tabs bar */}
          <div className="flex flex-wrap justify-center border-b border-slate-200 gap-1 sm:gap-2">
            {[
              { id: "trade", label: "Trade Capture", icon: "fa-file-signature" },
              { id: "risk", label: "Risk Management", icon: "fa-chart-line" },
              { id: "logistics", label: "Logistics Voyages", icon: "fa-ship" },
              { id: "finance", label: "Finance & Ledger", icon: "fa-scale-balanced" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 cursor-pointer transition-colors duration-200 ${
                  activeTab === tab.id
                    ? "border-[#FF9500] text-[#FF9500]"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`}
              >
                <i className={`fas ${tab.icon}`} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Dynamic Active Tab Content Panel */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
            {activeTab === "trade" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="text-[20px] font-black text-slate-900 flex items-center gap-2">
                    <span className="text-[#FF9500]">01.</span>
                    Physical &amp; Derivatives Trade Capture
                  </h3>
                  <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                    Record purchase and sales contracts for any soft commodity instantly. AgriCTRM handles multi-currency parameters, pricing differentials, optionalities, premium pricing matrices, and physical quality profiles (such as moisture levels, grades, and shrinkage bounds).
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-semibold">
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Joint pricing allocations</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Real-time hedging futures linkages</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Integrated counterparty database</li>
                  </ul>
                </div>
                <div className="bg-[#1A1C1E] border border-white/5 rounded-xl p-5 text-white/90 font-mono text-xs space-y-2 shadow-inner">
                  <div className="text-slate-500">// Simulated AgriCTRM REST API transaction log</div>
                  <div><span className="text-emerald-400">POST</span> /api/v1/contracts/capture</div>
                  <div className="text-slate-400">{`{ "commodity": "Cocoa", "type": "Purchase", "quantity_tons": 500, "differential_usd": 12.50, "hedged": true }`}</div>
                  <div className="text-slate-500 pt-2">// System Response</div>
                  <div className="text-emerald-400">{`Status: 201 Created (Contract #CTR-9482)`}</div>
                </div>
              </div>
            )}

            {activeTab === "risk" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="text-[20px] font-black text-slate-900 flex items-center gap-2">
                    <span className="text-[#FF9500]">02.</span>
                    Sophisticated Real-Time Risk Auditing
                  </h3>
                  <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                    Mitigate soft commodities market price volatility instantly. AgriCTRM calculates real-time Mark-to-Market (MtM) margins, Value-at-Risk (VaR) exposures, futures and options basis correlations, and alerts you before physical cargo commitments exceed your pre-authorized risk boundaries.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-semibold">
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Live ICE terminal futures price feeds</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Automated options delta adjustments</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Counterparty credit limit alerts</li>
                  </ul>
                </div>
                <div className="bg-[#1A1C1E] border border-white/5 rounded-xl p-5 text-white/90 font-mono text-xs space-y-2 shadow-inner">
                  <div className="text-slate-500">// Calculated Exposures Matrix</div>
                  <div><span className="text-amber-400">Open Position:</span> +2,450 Long Cocoa Contracts</div>
                  <div><span className="text-amber-400">ICE Terminal Basis:</span> $4,210.00 / Ton</div>
                  <div><span className="text-amber-400">Margin VaR:</span> $32,450.00 (Standard Limit: $50,000.00)</div>
                  <div className="text-emerald-400 pt-2">{`Status: SECURE (Exposures within 100% compliant boundary)`}</div>
                </div>
              </div>
            )}

            {activeTab === "logistics" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="text-[20px] font-black text-slate-900 flex items-center gap-2">
                    <span className="text-[#FF9500]">03.</span>
                    Vessel Voyage &amp; Silo Logistics Onboarding
                  </h3>
                  <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                    AgriCTRM handles physical bulk logistics, marine shipping bills of lading, barge laytime demurrage terms, silo allocations, packing lists, and quality adjustments. Stay completely coordinated with ship captains, customs officers, and regional truck freight operators.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-semibold">
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Standard Laytime Demurrage Calculator</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Real-time vessel freight ETA maps</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Automated customs documents routing</li>
                  </ul>
                </div>
                <div className="bg-[#1A1C1E] border border-white/5 rounded-xl p-5 text-white/90 font-mono text-xs space-y-2 shadow-inner">
                  <div className="text-slate-500">// Vessel Charter Voyage Summary</div>
                  <div><span className="text-sky-400">Ship:</span> MV Royal Ocean (Voyage #VOY-1288)</div>
                  <div><span className="text-sky-400">Route:</span> Abidjan, CI ➡️ Rotterdam, NL</div>
                  <div><span className="text-sky-400">Cargo:</span> 12,500 Bags Cocoa Beans (Grade A)</div>
                  <div className="text-emerald-400 pt-2">{`Status: In Transit (ETA: May 26, 2026)`}</div>
                </div>
              </div>
            )}

            {activeTab === "finance" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <h3 className="text-[20px] font-black text-slate-900 flex items-center gap-2">
                    <span className="text-[#FF9500]">04.</span>
                    Finance, provisional invoicing &amp; Ledgers
                  </h3>
                  <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                    Ensure seamless financial transparency. Automatically calculate provisional invoices based on initial shipping bills of lading, adjust weights and shrinkage factors upon delivery inspections, and generate final corporate invoices for posting to ERPs like Microsoft Business Central.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 font-semibold">
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Automated provisional &amp; final invoices</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Integrated shrinkage weight calculations</li>
                    <li className="flex items-center gap-2"><i className="fas fa-check text-[#FF9500]" /> Direct ERP accounting sync connectors</li>
                  </ul>
                </div>
                <div className="bg-[#1A1C1E] border border-white/5 rounded-xl p-5 text-white/90 font-mono text-xs space-y-2 shadow-inner">
                  <div className="text-slate-500">// Ledger Accounting Posting Sync</div>
                  <div><span className="text-purple-400">Journal:</span> Provisional Purchase Invoice (#INV-940)</div>
                  <div><span className="text-purple-400">ERP Status:</span> Synced (MS Dynamics BC Account #39420)</div>
                  <div><span className="text-purple-400">Final Audit:</span> Balanced ($524,500.00 Net)</div>
                  <div className="text-emerald-400 pt-2">{`Status: POSTED SUCCESSFUL`}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Free product sheet download block */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,#FF9500,transparent_35%)] opacity-10" />
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                Download Our Complete <br />
                <span className="text-[#FF9500]">AgriCTRM Product Sheet</span>
              </h2>
              <p className="text-[14px] text-slate-400 leading-relaxed font-light">
                The technological innovations and unique industry-specific functionalities of AgriCTRM guarantee all the information you need is just a single touch away – anytime, anywhere.
              </p>
              <p className="text-[14px] text-slate-400 leading-relaxed font-light">
                Through continuous updates reflecting ongoing innovations made by our R&amp;D department, we ensure that AgriCTRM is uniquely suited to handle your daily trading needs. Download our Product Sheet for free.
              </p>
              
              {/* Fake download form */}
              <form onSubmit={(e) => { e.preventDefault(); alert("Thank you! Your AgriCTRM Product Sheet download link has been sent to your email."); }} className="flex flex-col sm:flex-row gap-3 max-w-md pt-2">
                <input 
                  type="email" 
                  placeholder="Enter your professional email" 
                  className="bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9500] flex-1"
                  required
                />
                <button 
                  type="submit"
                  className="bg-[#FF9500] hover:bg-[#E08500] text-white px-5 py-3 rounded-lg text-xs font-black uppercase tracking-wider transition-colors cursor-pointer shadow-md"
                >
                  Download Info
                </button>
              </form>
            </div>

            <div className="relative">
              <img 
                src="https://www.agiboo.com/wp-content/uploads/2025/02/screenshot-agiblocks-1024x894.png" 
                alt="AgriCTRM dashboard preview" 
                className="w-full h-auto object-contain rounded-xl border border-white/5 shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Special soft commodities sector capabilities */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/60">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF9500]">Specialized Markets</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Pre-Configured Commodity Modules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {commodityFeatures.map((commodity, index) => (
              <div key={index} className="bg-slate-50 border border-slate-200/80 rounded-xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                <div>
                  <img src={commodity.image} alt={commodity.title} className="w-full h-44 object-cover" />
                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-extrabold text-slate-900">{commodity.title}</h3>
                    <p className="text-[13px] text-slate-500 leading-relaxed font-light">{commodity.description}</p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <Link href="/demo" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9500] hover:text-[#E08500] transition-colors">
                    Request Demo Access
                    <i className="fas fa-arrow-right text-[10px]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Partners Logos */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/65 text-center bg-slate-50">
        <div className="mx-auto max-w-7xl space-y-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            Strategic AgriCTRM Software Partnerships
          </h2>
          
          <div className="flex flex-wrap justify-center items-center gap-12 pt-4">
            {clientLogos.map((logo, index) => (
              <div key={index} className="transition-transform duration-200 hover:scale-105">
                <img src={logo.src} alt={logo.alt} className="h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}