"use client";

import Link from "next/link";

export default function TermsConditionsPage() {
  return (
    <div className="flex flex-col bg-[#F4F6F8] min-h-screen font-sans">
      
      {/* Premium Hero Banner */}
      <section className="bg-gradient-to-r from-[#1A1C1E] via-[#232A31] to-[#2D353F] text-white py-16 sm:py-20 relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#FF9500,transparent_45%)] opacity-15" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.4))]" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-slate-400 text-xs sm:text-[13px] mb-4 font-medium uppercase tracking-wider">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-slate-600">/</span>
            <span className="text-[#FF9500]">Terms &amp; Conditions</span>
          </nav>
          
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight flex items-center gap-3">
              <span className="h-2 w-8 bg-[#FF9500] rounded" />
              Terms &amp; Conditions
            </h1>
            <p className="text-slate-300 text-[14px] sm:text-[16px] mt-4 leading-relaxed max-w-2xl font-light">
              Understand your licensing rights, system SLAs, trade booking liabilities, and intellectual property limits.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 uppercase tracking-widest bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 inline-block">
              <span>Effective Date: May 18, 2026</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span>AgriCTRM Commodity Tech BV</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Double Column Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Sticky Sidebar Outline (Left 3 Columns) */}
            <aside className="lg:col-span-3 hidden lg:block">
              <div className="sticky top-28 space-y-6">
                <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs">
                  <h4 className="text-slate-900 text-xs uppercase font-extrabold tracking-widest pb-3 border-b border-slate-100 flex items-center gap-2">
                    <i className="fas fa-file-contract text-[#FF9500]"></i>
                    Covenants Outline
                  </h4>
                  <nav className="mt-4 flex flex-col gap-3 font-semibold text-[13px] text-slate-500">
                    <a href="#binding" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      1. Binding Agreement
                    </a>
                    <a href="#licensing" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      2. Licensing Scopes
                    </a>
                    <a href="#availability" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      3. Service Availability
                    </a>
                    <a href="#integrity" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      4. Portfolio Integrity
                    </a>
                    <a href="#ip" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      5. Intellectual Property
                    </a>
                    <a href="#jurisdiction" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      6. Jurisdictions
                    </a>
                  </nav>
                </div>

                <div className="bg-gradient-to-br from-[#232A31] to-[#1A1C1E] rounded-xl p-6 text-white border border-white/5 shadow-xs relative overflow-hidden">
                  <div className="absolute -right-6 -bottom-6 text-white/5 text-[100px] font-black pointer-events-none select-none">
                    <i className="fas fa-scale-balanced"></i>
                  </div>
                  <h5 className="font-extrabold text-[15px] tracking-tight mb-2">Legal Inquiries</h5>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Require custom corporate licensing, enterprise SLAs, or custom legal revisions?
                  </p>
                  <a 
                    href="mailto:contact@agrictrm.invalid" 
                    className="inline-block w-full text-center bg-[#FF9500] hover:bg-[#E08500] text-white text-xs font-bold py-2.5 rounded-lg transition-colors"
                  >
                    Email Legal Desk
                  </a>
                </div>
              </div>
            </aside>

            {/* Document Content (Right 9 Columns) */}
            <article className="lg:col-span-9 space-y-12">
              
              {/* Highlight Banner / Alert */}
              <div className="bg-amber-50 border-l-4 border-[#FF9500] rounded-r-xl p-5 sm:p-6 text-[14px] text-amber-900 leading-relaxed">
                <div className="flex gap-3">
                  <i className="fas fa-circle-info text-[#FF9500] text-lg mt-0.5" />
                  <div>
                    <strong className="font-bold block mb-1">Corporate Representation Covenant</strong>
                    By logging into the AgriCTRM dashboard modules, you represent that you hold the necessary broker authorizations and hedging clearances to bind your corporate entity to physical commodity transactions.
                  </div>
                </div>
              </div>

              {/* Sections details */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-10 text-[15px] text-slate-600 leading-relaxed">
                
                {/* 1. Binding Agreement */}
                <div id="binding" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">01.</span>
                    Binding Agreement
                  </h3>
                  <p>
                    Welcome to the AgriCTRM Platform. By accessing or using our websites, demonstration portals, API sandboxes, and cloud-native software modules, you agree to comply with and be bound by these Terms &amp; Conditions. If you are entering into this agreement on behalf of a physical trading house, export cooperative, or commodity merchant, you covenant that you hold the legal authority to bind that corporate entity.
                  </p>
                  <p>
                    If you do not agree with any part of these provisions, you must immediately terminate all active sessions and cease sandbox access.
                  </p>
                </div>

                {/* 2. Licensing Scopes & Sandbox usage */}
                <div id="licensing" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">02.</span>
                    Licensing Scopes &amp; Sandbox Usage
                  </h3>
                  <p>
                    Subject to an active software license agreement, AgriCTRM grants clients a non-exclusive, non-transferable, revocable right to access and utilize our modules (Trade Capture, Risk Exposure, Logistics Voyages, and Financial Settlements).
                  </p>
                  <p>
                    Use of our demo sandbox is provided solely for technical feasibility evaluations and mock booking runs. Any commercial exploitation, load testing, or scraping of market futures data feeds inside the sandbox remains strictly prohibited.
                  </p>
                </div>

                {/* 3. Service Availability and SLAs */}
                <div id="availability" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">03.</span>
                    Service Availability and SLAs
                  </h3>
                  <p>
                    While we target a 99.95% cloud availability SLA for production databases, AgriCTRM does not warrant that sandbox demo portals will operate completely uninterrupted or error-free.
                  </p>
                  <p>
                    System maintenance windows are typically scheduled during weekend trading closures (Saturday 22:00 CET to Sunday 22:00 CET) to minimize active trade booking interruptions. Notice of emergency maintenance windows will be communicated via active developer console headers at least 4 hours in advance.
                  </p>
                </div>

                {/* 4. Counterparty and API Integrity */}
                <div id="integrity" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">04.</span>
                    Counterparty &amp; API Integrity
                  </h3>
                  <p>
                    Clients are solely responsible for verifying the accuracy of physical quality code parameters (grade, moisture shrink, weight coefficients), clearing broker API integrations, and invoice details booked or executed inside the platform.
                  </p>
                  <p>
                    AgriCTRM is a software tool and does not assume responsibility for hedging deficits, physical execution losses, or laytime calculation disputes resulting from incorrect data inputs, corrupted broker clearing connections, or system misconfigurations.
                  </p>
                </div>

                {/* 5. Intellectual Property */}
                <div id="ip" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">05.</span>
                    Intellectual Property Rights
                  </h3>
                  <p>
                    All codebases, design layout themes, custom agricultural SVG logos, modules, databases architecture, and algorithms (such as laytime calculators and futures allocation matching) are the exclusive intellectual property of AgriCTRM Commodity Tech BV.
                  </p>
                  <p>
                    Clones, reproductions, scraping, reverse-engineering, or decompiling of platform features or database structures are strictly prohibited and will be prosecuted under global copyright protections.
                  </p>
                </div>

                {/* 6. Jurisdictions */}
                <div id="jurisdiction" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">06.</span>
                    Governing Law &amp; Jurisdictions
                  </h3>
                  <p>
                    These Terms &amp; Conditions are governed by and construed in accordance with the laws of the Netherlands. Any legal disputes, arbitration filings, or corporate contract claims arising under these covenants shall be submitted exclusively to the competent courts of Amsterdam, Netherlands.
                  </p>
                </div>

              </div>

            </article>

          </div>
        </div>
      </section>
      
    </div>
  );
}
