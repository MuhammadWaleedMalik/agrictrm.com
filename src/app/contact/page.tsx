// app/contact/page.tsx - Contact Us Page
"use client";

import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'demo',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Success response
    setSubmitStatus({
      type: 'success',
      message: 'Thank you! Your inquiry has been submitted. Our team will contact you shortly.'
    });
    setFormData({ name: '', email: '', inquiryType: 'demo', message: '' });
    setIsSubmitting(false);
  };

  return (
    <>
      <div className="flex flex-col bg-[#F8F9FA] min-h-screen">
        {/* Hero Section */}
        <section className="bg-[url('https://www.agiboo.com/wp-content/uploads/2020/02/contactus-allpage.jpg')] bg-cover bg-center text-white py-16 sm:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#FF9500]">Inquiry Router</span>
              <h1 className="text-[36px] sm:text-[48px] font-black tracking-tight leading-none text-white">Contact Our CTRM Consultants</h1>
              <p className="text-slate-300 text-[16px] sm:text-[18px] leading-relaxed">Have questions about platform capabilities, pricing models, custom templates, or integrations? Reach out today.</p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Contact Info Cards */}
              <div className="lg:col-span-5 space-y-6">
                {/* Sales Card */}
                <div className="bg-white border border-slate-200 p-6 rounded-lg shadow-xs flex items-start gap-4">
                  <div className="h-10 w-10 bg-orange-50 text-[#FF9500] rounded flex items-center justify-center shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-[15px]">Corporate Sales</h4>
                    <a href="mailto:contact@agrictrm.invalid" className="text-[14px] text-slate-500 hover:text-[#FF9500] transition-custom">contact@agrictrm.invalid</a>
                    <p className="text-[12px] text-slate-400">Request price lists or contract scoping audits.</p>
                  </div>
                </div>
                {/* Support Card */}
                <div className="bg-white border border-slate-200 p-6 rounded-lg shadow-xs flex items-start gap-4">
                  <div className="h-10 w-10 bg-teal-50 text-teal-600 rounded flex items-center justify-center shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-[15px]">Support Desk</h4>
                    <a href="tel:12345678" className="text-[14px] text-slate-500 hover:text-teal-600 transition-custom">12345678</a>
                    <p className="text-[12px] text-slate-400">24/7 SLA active hotline support line.</p>
                  </div>
                </div>
                {/* Headquarters Card */}
                <div className="bg-white border border-slate-200 p-6 rounded-lg shadow-xs flex items-start gap-4">
                  <div className="h-10 w-10 bg-cyan-50 text-cyan-600 rounded flex items-center justify-center shrink-0">
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-[15px]">Corporate Headquarters</h4>
                    <p className="text-[14px] text-slate-500">Keizersgracht 421, <br />1016 EK Amsterdam, Netherlands</p>
                    <p className="text-[12px] text-slate-400">Incorporated with AgriCTRM Commodity Tech BV.</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-8 shadow-xs">
                <h3 className="text-xl font-bold text-slate-900 mb-6 pb-3 border-b border-slate-100 flex items-center gap-2">
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-[#FF9500]" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                  Submit a Corporate Question
                </h3>

                {submitStatus.type && (
                  <div className={`mb-6 p-4 rounded-lg ${submitStatus.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    {submitStatus.message}
                  </div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">Your Name</label>
                      <input
                        required
                        name="name"
                        placeholder="e.g. Hendrik Jansen"
                        className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#FF9500] focus:bg-white transition-custom"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">Corporate Email Address</label>
                      <input
                        required
                        name="email"
                        placeholder="e.g. contact@agrictrm.invalid"
                        className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#FF9500] focus:bg-white transition-custom"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">Inquiry Type</label>
                    <select
                      name="inquiryType"
                      className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-[13.5px] font-bold text-slate-700 focus:outline-none focus:border-[#FF9500] focus:bg-white transition-custom"
                      value={formData.inquiryType}
                      onChange={handleChange}
                    >
                      <option value="demo">Request Custom Sandbox Demo Session</option>
                      <option value="pricing">Request Platform Licensing Price List</option>
                      <option value="advisory">Request Risk &amp; Hedging Advisory Scoping</option>
                      <option value="general">Other Corporate Inquiry</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">Detailed Message</label>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Describe your current commodity operations, specific soft commodity parameters, and requirements..."
                      className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#FF9500] focus:bg-white transition-custom resize-none"
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#FF9500] hover:bg-[#E08500] disabled:bg-slate-400 text-white font-extrabold py-3.5 rounded text-[13px] uppercase tracking-wider active:scale-95 transition-custom flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Sending...' : 'Transmit Inquiry'}
                    {!isSubmitting && (
                      <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                      </svg>
                    )}
                  </button>
                </form>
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