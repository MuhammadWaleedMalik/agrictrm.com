// app/about/page.tsx - About Us Page
"use client";

import React from 'react';

export default function AboutPage() {
  return (
    <>
      <div className="flex flex-col bg-[#F8F9FA] min-h-screen">
        {/* Hero Section */}
        <section className="bg-[url('https://www.agiboo.com/wp-content/uploads/2020/02/aboutus-allpage.jpg')] bg-cover bg-center text-white py-16 sm:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#FF9500]">Corporate Story</span>
              <h1 className="text-[36px] sm:text-[48px] font-black tracking-tight leading-none text-white">About AgriCTRM</h1>
              <p className="text-slate-300 text-[16px] sm:text-[18px] leading-relaxed">We build specialized cloud software that simplifies complex commodity trading, risk audits, and global supply logistics for agricultural commodities.</p>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-[15px] sm:text-[16px] leading-relaxed text-slate-600">
            <div className="max-w-xl space-y-2">
              <span className="text-[12px] font-bold text-[#FF9500] uppercase tracking-wider block">Our Vision</span>
              <h2 className="text-3xl font-black text-slate-900 leading-tight">Commodity Trade Management, Refined.</h2>
            </div>
            <p>AgriCTRM was founded in response to a major challenge: while generic enterprise risk managers (ERMs) exist, they are structurally incapable of handling the highly specific operations of agricultural physical trades. Differentials, bag shrinkage, laytime rules, and futures hedging are often left to brittle local Excel documents.</p>
            <p>Our core mission is to unify physical trade capture, real-time exposure matrices, supply-chain logistics, and automated back-office billing into a single, cloud-native system. By combining extensive commodity trading expertise with cutting-edge system architectures, we give merchants full visibility of their margins at every step of the cargo's journey.</p>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-slate-100">
              <div className="space-y-2">
                <div className="h-10 w-10 bg-orange-50 text-[#FF9500] rounded flex items-center justify-center">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="12" r="6"></circle>
                    <circle cx="12" cy="12" r="2"></circle>
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 text-[15px]">Focus on Softs</h4>
                <p className="text-[13px] text-slate-500">Dedicated templates for cocoa grade count, coffee parchment weights, sugar bag limits, and grains laytimes.</p>
              </div>
              <div className="space-y-2">
                <div className="h-10 w-10 bg-teal-50 text-teal-600 rounded flex items-center justify-center">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 text-[15px]">Real-time Position</h4>
                <p className="text-[13px] text-slate-500">Every contract transaction booked triggers instant futures matching calculations and stress assessments.</p>
              </div>
              <div className="space-y-2">
                <div className="h-10 w-10 bg-cyan-50 text-cyan-600 rounded flex items-center justify-center">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 text-[15px]">Audit Compliance</h4>
                <p className="text-[13px] text-slate-500">Complete historical trade audibility with direct accounting ledgers and month-end journal creations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="text-[13px] font-bold text-[#FF9500] uppercase tracking-widest block">Our Team</span>
              <h2 className="text-[30px] sm:text-[34px] font-black tracking-tight text-slate-900 leading-tight">Executive Leadership</h2>
              <p className="text-slate-500 text-[14px] leading-relaxed">Meet our team of commodity risk experts, software architects, and logistics professionals.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Team Member 1 */}
              <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-xs hover:shadow-md transition-custom flex flex-col gap-4 text-center items-center">
                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-[#FF9500]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-900">Hendrik Jansen</h4>
                  <span className="text-[12px] font-extrabold uppercase text-[#FF9500] tracking-wider block">Chief Executive Officer &amp; Founder</span>
                </div>
                <p className="text-[13px] text-slate-500 leading-relaxed max-w-xs">20+ years of commodity trading experience at Cargill and global soft commodity houses.</p>
              </div>
              {/* Team Member 2 */}
              <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-xs hover:shadow-md transition-custom flex flex-col gap-4 text-center items-center">
                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-[#FF9500]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-900">Elena Rostov</h4>
                  <span className="text-[12px] font-extrabold uppercase text-[#FF9500] tracking-wider block">Chief Technology Officer</span>
                </div>
                <p className="text-[13px] text-slate-500 leading-relaxed max-w-xs">Expert in distributed ledger technologies and former architect of high-volume financial trade systems.</p>
              </div>
              {/* Team Member 3 */}
              <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-xs hover:shadow-md transition-custom flex flex-col gap-4 text-center items-center">
                <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-[#FF9500]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-900">Marcello Costa</h4>
                  <span className="text-[12px] font-extrabold uppercase text-[#FF9500] tracking-wider block">Head of CTRM Implementation</span>
                </div>
                <p className="text-[13px] text-slate-500 leading-relaxed max-w-xs">Specialist in agricultural barge/vessel supply logistics and counterparty risk scoring systems.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .transition-custom {
          transition: all 0.2s ease;
        }
        .shadow-xs {
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </>
  );
}