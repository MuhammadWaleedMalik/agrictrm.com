"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function AgrictrmServicesPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [accessCode, setAccessCode] = useState("");
  const [authError, setAuthError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Restore session from localStorage if applicable
  useEffect(() => {
    const session = localStorage.getItem("agrictrm_services_auth");
    if (session === "authorized") {
      setIsUnlocked(true);
    }
  }, []);

  const handleAuthentication = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAuthError(false);

    // Simulated short database check latency
    setTimeout(() => {
      if (accessCode.trim().toLowerCase() === "agri123" || accessCode.trim().toLowerCase() === "demo") {
        setIsUnlocked(true);
        localStorage.setItem("agrictrm_services_auth", "authorized");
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
      localStorage.setItem("agrictrm_services_auth", "authorized");
      setIsLoading(false);
    }, 400);
  };

  const handleLogOut = () => {
    setIsUnlocked(false);
    localStorage.removeItem("agrictrm_services_auth");
    setAccessCode("");
  };

  // Client logos data
  const clients = [
    { id: 1, name: "Touton", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-touton-greytone.jpg", url: "https://touton.com/" },
    { id: 2, name: "RCMA Group", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-rcm-agroup-greytone.png", url: "https://www.linkedin.com/company/rcmagroup/" },
    { id: 3, name: "Daarnhouwer", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-daarnhouwer-greytone.png", url: "https://www.daarnhouwer.nl/" },
    { id: 4, name: "Tereos", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-tereos-greytone.png", url: "https://tereos.com/en/group/" },
    { id: 5, name: "Hottlet", logo: "https://www.agiboo.com/wp-content/uploads/2020/02/logo-hottlet-greytone.png", url: "https://www.suedzucker.com/" }
  ];

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Real-time risk management: what does it really mean (for the commodity trader)?",
      date: "May 8, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/quang-nguyen-vinh-JmBiOr2foXI-unsplash-300x200.jpg",
      link: "https://www.agiboo.com/real-time-risk-management/"
    },
    {
      id: 2,
      title: "How (proper) Mark to Market-functionality changes the way you manage soft commodity risk",
      date: "May 1, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/carlos-felipe-ramirez-mesa-Ni7Cfu8AIMI-unsplash-300x200.jpg",
      link: "https://www.agiboo.com/how-proper-mark-to-market-functionality-changes-the-way-you-manage-soft-commodity-risk/"
    },
    {
      id: 3,
      title: "An Agricultural CTRM is not the same as an Energy CTRM– and why that matters",
      date: "April 8, 2026",
      image: "https://www.agiboo.com/wp-content/uploads/2026/05/getty-images-17RKft4BeFM-unsplash-300x199.jpg",
      link: "https://www.agiboo.com/an-agricultural-ctrm-is-not-the-same-as-an-energy-ctrm-and-why-that-matters/"
    }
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
              You are attempting to access the confidential <strong>AgriCTRM Implementation &amp; Services Portal</strong>. Authorized credentials or sandbox keys are required.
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

      {/* Hero Section */}
      <section className="relative w-full min-y-[450px] bg-gradient-to-r from-[#1A1C1E] via-[#232A31] to-[#2D353F] text-white py-16 sm:py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#FF9500,transparent_45%)] opacity-15" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.5))]" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-slate-400 text-xs sm:text-[13px] mb-4 font-medium uppercase tracking-wider">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-600">/</span>
            <span className="text-[#FF9500]">Services</span>
          </nav>
          
          <div className="max-w-3xl">
            <span className="bg-[#FF9500]/15 text-[#FF9500] border border-[#FF9500]/30 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-4">
              Implementation &amp; Support
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Full Assistance from Our <br />
              <span className="text-[#FF9500]">Professional CTRM Team</span>
            </h1>
            <p className="text-slate-300 text-[15px] sm:text-[17px] mt-4 leading-relaxed max-w-2xl font-light">
              We offer comprehensive support throughout your CTRM journey, from initial strategic advisory and system onboarding to ongoing SLAs and upgrades.
            </p>
          </div>
        </div>
      </section>

      {/* Our Experience Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-6 sm:p-10 shadow-xs">
            <div 
              className="min-h-[400px] w-full bg-cover bg-center rounded-xl relative overflow-hidden" 
              style={{ backgroundImage: 'url("https://www.agiboo.com/wp-content/uploads/2020/02/services-experience.jpg")' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white pr-6">
                <h4 className="text-[20px] font-black tracking-tight mb-1">20+ Years Experience</h4>
                <p className="text-xs text-slate-300">in commodity trading and risk management infrastructure.</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                Our Experience is <br />
                <span className="text-[#FF9500]">at Your Disposal</span>
              </h2>
              <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                The AgriCTRM team has significant experience in commodities industries and has supported many reputable customers in their commodity trade and risk management challenges. Our experience was built in senior management positions and leans on our operational involvement in commodity trading, procurement, finance and information technology. Our combined skills offer a practical breeding ground for consulting engagements, delivering end-to-end solutions with effective project management.
              </p>
              <div className="pt-2">
                <Link href="/demo" className="inline-flex items-center justify-center bg-[#FF9500] hover:bg-[#E08500] text-white px-6 py-3 rounded-lg text-sm font-extrabold uppercase tracking-wider transition-colors shadow-md">
                  Get a Free Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick & Effortless Implementation Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/60 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                A Quick and Effortless <br />
                <span className="text-[#FF9500]">System Implementation</span>
              </h2>
              <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                At AgriCTRM, we believe that the success of a CTRM system depends on an effective implementation. Deployment of such a system is not daily routine for most of our clients, nor should it become a core concern for them. We are experienced in smooth transitions and have our clients up and running quickly. 
              </p>
              <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                This rapid implementation is supported by the agility of AgriCTRM Solutions, its flexible integration capabilities, and its attractive user interface. We offer cloud services at a hosting provider of our client's choice, but also offer hosting services through our own preferred provider.
              </p>
              <div className="pt-2">
                <Link href="/solutions" className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg text-sm font-extrabold uppercase tracking-wider transition-colors shadow-md">
                  Explore AgriCTRM Solutions
                </Link>
              </div>
            </div>

            <div 
              className="min-h-[400px] w-full bg-cover bg-center rounded-2xl border border-slate-200" 
              style={{ backgroundImage: 'url("https://www.agiboo.com/wp-content/uploads/2020/03/Inventory-interface@3x.png")' }}
            />
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/60">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-6 sm:p-10 shadow-xs">
            <div 
              className="min-h-[400px] w-full bg-cover bg-center rounded-xl" 
              style={{ backgroundImage: 'url("https://www.agiboo.com/wp-content/uploads/2020/02/services-allpage.jpg")' }}
            />
            
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                Full Customer Support <br />
                <span className="text-[#FF9500]">Available at Any Time</span>
              </h2>
              <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                We offer our clients a comprehensive maintenance and support program with regular software updates for AgriCTRM. These updates cater for changes in technology and platforms, but also offer free enhancements and upgrades. 
              </p>
              <p className="text-[14px] text-slate-650 leading-relaxed font-light">
                We ensure that our customers always have a version available that is compatible with their platforms and browsers. Users are supported on new features with release notes and reference guide updates.
              </p>
              <div className="pt-2">
                <Link href="/contact" className="inline-flex items-center justify-center bg-[#FF9500] hover:bg-[#E08500] text-white px-6 py-3 rounded-lg text-sm font-extrabold uppercase tracking-wider transition-colors shadow-md">
                  Contact Our Support Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/65 text-center">
        <div className="mx-auto max-w-7xl space-y-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            AgriCTRM Has Been Implemented Globally <br />
            for <span className="text-[#FF9500]">Various Satisfied Clients</span>
          </h2>
          
          <div className="flex flex-wrap justify-center items-center gap-12 pt-6">
            {clients.map(client => (
              <div key={client.id} className="transition-transform duration-200 hover:scale-105">
                <a href={client.url} target="_blank" rel="noopener noreferrer" className="block">
                  <img src={client.logo} alt={client.name} className="h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Updates / News Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/65 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF9500]">Market Updates</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Latest AgriCTRM Insights
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map(post => (
              <div key={post.id} className="bg-white border border-slate-200/80 rounded-xl overflow-hidden hover:shadow-lg hover:border-slate-300 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                  <div className="p-6 space-y-3">
                    <span className="text-xs font-semibold text-slate-400 font-mono">{post.date}</span>
                    <h4 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">{post.title}</h4>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <a 
                    href={post.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9500] hover:text-[#E08500] transition-colors"
                  >
                    Read More
                    <i className="fas fa-arrow-right text-[10px]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}