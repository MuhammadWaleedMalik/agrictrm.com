"use client";

import Link from "next/link";

export default function PrivacyPolicyPage() {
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
            <span className="text-[#FF9500]">Privacy Policy</span>
          </nav>
          
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight flex items-center gap-3">
              <span className="h-2 w-8 bg-[#FF9500] rounded" />
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-[14px] sm:text-[16px] mt-4 leading-relaxed max-w-2xl font-light">
              How AgriCTRM collects, stores, secures, and handles corporate trading portfolios and transaction records under global compliance regulations.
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
                    <i className="fas fa-list-ul text-[#FF9500]"></i>
                    Document Sections
                  </h4>
                  <nav className="mt-4 flex flex-col gap-3 font-semibold text-[13px] text-slate-500">
                    <a href="#overview" className="hover:text-[#FF9500] active:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      1. Overview &amp; Scope
                    </a>
                    <a href="#storage" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      2. Corporate Trade Data
                    </a>
                    <a href="#collect" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      3. Information We Collect
                    </a>
                    <a href="#sharing" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      4. Data Sharing Policy
                    </a>
                    <a href="#security" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      5. Security Standards
                    </a>
                    <a href="#contact" className="hover:text-[#FF9500] transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                      6. Contacts &amp; GDPR
                    </a>
                  </nav>
                </div>

                <div className="bg-gradient-to-br from-[#232A31] to-[#1A1C1E] rounded-xl p-6 text-white border border-white/5 shadow-xs relative overflow-hidden">
                  <div className="absolute -right-6 -bottom-6 text-white/5 text-[100px] font-black pointer-events-none select-none">
                    ?
                  </div>
                  <h5 className="font-extrabold text-[15px] tracking-tight mb-2">Need direct help?</h5>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Have questions about our data encryption standards or GDPR audits?
                  </p>
                  <a 
                    href="mailto:contact@agrictrm.invalid" 
                    className="inline-block w-full text-center bg-[#FF9500] hover:bg-[#E08500] text-white text-xs font-bold py-2.5 rounded-lg transition-colors"
                  >
                    Contact DPO Desk
                  </a>
                </div>
              </div>
            </aside>

            {/* Document Content (Right 9 Columns) */}
            <article className="lg:col-span-9 space-y-12">
              
              {/* Highlight Banner / Alert */}
              <div className="bg-amber-50 border-l-4 border-[#FF9500] rounded-r-xl p-5 sm:p-6 text-[14px] text-amber-900 leading-relaxed">
                <div className="flex gap-3">
                  <i className="fas fa-shield-alt text-[#FF9500] text-lg mt-0.5" />
                  <div>
                    <strong className="font-bold block mb-1">Strict Single-Tenant Isolation Commitment</strong>
                    All transaction logs, pricing differentials, laytime calculations, and contract journals are isolated in dedicated database containers with multi-layered authorization credentials.
                  </div>
                </div>
              </div>

              {/* Sections details */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-10 text-[15px] text-slate-600 leading-relaxed">
                
                {/* 1. Overview and Scope */}
                <div id="overview" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">01.</span>
                    Overview and Scope
                  </h3>
                  <p>
                    AgriCTRM Commodity Tech BV (&quot;AgriCTRM,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy and is committed to protecting the corporate and personal data you trust us with. This Privacy Policy details how we collect, store, share, and protect your information when using our next-generation cloud-native CTRM platform, marketing website, or sandbox demo networks.
                  </p>
                  <p>
                    By using our software products, you signify your compliance with these terms. We encourage you to read this carefully to understand our data storage protocols and compliance scopes.
                  </p>
                </div>

                {/* 2. Corporate Trade Data Storage */}
                <div id="storage" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">02.</span>
                    Corporate Trade Data Storage
                  </h3>
                  <p>
                    Any physical trade contracts, pricing differentials, futures allocation metrics, counterparty clearing accounts details, laytime demurrage files, and financial journals uploaded or generated inside the AgriCTRM Platform are treated as <strong className="text-slate-900 font-semibold">Strictly Confidential Corporate Data</strong>.
                  </p>
                  <p>
                    These data batches are isolated inside dedicated cloud sandboxes and protected with enterprise AES-256 database encryption. Only authorized employees with explicit operational support tickets may access metadata logs, and only under absolute strict NDA protocols.
                  </p>
                </div>

                {/* 3. Information We Collect */}
                <div id="collect" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">03.</span>
                    Information We Collect
                  </h3>
                  <p>
                    While delivering zero-latency CTRM processing, we record limited information, classified below:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-150">
                      <div className="h-9 w-9 rounded-lg bg-[#FF9500]/10 text-[#FF9500] flex items-center justify-center mb-3">
                        <i className="fas fa-id-card text-[15px]"></i>
                      </div>
                      <h5 className="font-extrabold text-slate-900 text-[14px] mb-1">Account details</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Names, professional email directories, corporate telephone lines, and physical billing addresses.
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-150">
                      <div className="h-9 w-9 rounded-lg bg-[#FF9500]/10 text-[#FF9500] flex items-center justify-center mb-3">
                        <i className="fas fa-key text-[15px]"></i>
                      </div>
                      <h5 className="font-extrabold text-slate-900 text-[14px] mb-1">API Credentials</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Encrypted broker clearing keys, physical shipping integration tokens, and client ERP tags.
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-150">
                      <div className="h-9 w-9 rounded-lg bg-[#FF9500]/10 text-[#FF9500] flex items-center justify-center mb-3">
                        <i className="fas fa-laptop text-[15px]"></i>
                      </div>
                      <h5 className="font-extrabold text-slate-900 text-[14px] mb-1">Device Loggers</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        IP addresses, browser configurations, audit logs, and performance metrics to secure services.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 4. Data Sharing and Transfer */}
                <div id="sharing" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">04.</span>
                    Data Sharing and Transfer
                  </h3>
                  <p>
                    AgriCTRM will <strong className="text-slate-900 font-semibold">never</strong> sell, rent, or lease your trading portfolio datasets or corporate information to third-party databases. We only transmit trade data to authorized external systems (like clearing brokers and client ERP systems) based on explicit user-configured API rules.
                  </p>
                  <p>
                    Cross-border data transmissions occur exclusively via secure HTTPS socket pipelines, utilizing industry-standard cryptographic handshakes to prevent man-in-the-middle exploits.
                  </p>
                </div>

                {/* 5. Security Standards */}
                <div id="security" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">05.</span>
                    Security Standards
                  </h3>
                  <p>
                    We implement high-fidelity physical, administrative, and technological security controls:
                  </p>
                  <ul className="space-y-2.5 text-[14px] text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-check-circle text-[#FF9500] mt-1 text-[13px]"></i>
                      <span><strong>TLS 1.3 socket transmission:</strong> All active sessions and transactions are encrypted in flight.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-check-circle text-[#FF9500] mt-1 text-[13px]"></i>
                      <span><strong>Single-Tenant Isolations:</strong> Prevent data cross-contamination and guarantee high availability.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-check-circle text-[#FF9500] mt-1 text-[13px]"></i>
                      <span><strong>Role-Based Access Control (RBAC):</strong> Custom user clearance scopes for traders, operators, and risk managers.</span>
                    </li>
                  </ul>
                </div>

                {/* 6. Contacts and Regulatory Compliance */}
                <div id="contact" className="scroll-mt-24 space-y-4">
                  <h3 className="text-[19px] font-black text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="text-[#FF9500]">06.</span>
                    Contacts and Regulatory Compliance
                  </h3>
                  <p>
                    AgriCTRM complies with General Data Protection Regulation (GDPR) standards. If you have questions regarding data retention, purging, or corporate privacy audits, contact our Data Protection Officer at:
                  </p>
                  <div className="bg-slate-50 border border-slate-150 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h5 className="font-extrabold text-slate-900 text-[15px]">AgriCTRM DPO Response Desk</h5>
                      <p className="text-xs text-slate-500 mt-0.5">Keizersgracht 421, 1016 EK Amsterdam, NL</p>
                    </div>
                    <a 
                      href="mailto:contact@agrictrm.invalid" 
                      className="inline-flex items-center gap-2 bg-[#FF9500] hover:bg-[#E08500] text-white text-xs font-extrabold px-4 py-2.5 rounded-lg transition-colors shadow-sm cursor-pointer"
                    >
                      <i className="fas fa-paper-plane"></i>
                      contact@agrictrm.invalid
                    </a>
                  </div>
                </div>

              </div>

            </article>

          </div>
        </div>
      </section>
      
    </div>
  );
}
