"use client";

import { useState } from "react";
import { 
  FiCalendar, 
  FiClock, 
  FiCheckCircle, 
  FiSliders, 
  FiCpu, 
  FiAward,
  FiBookOpen
} from "react-icons/fi";

export default function DemoPage() {
  const [sector, setSector] = useState("Cocoa");
  const [selectedTime, setSelectedTime] = useState("10:00 AM CET");
  const [booked, setBooked] = useState(false);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  const timeSlots = ["09:00 AM CET", "10:00 AM CET", "02:00 PM CET", "03:30 PM CET"];

  const handleBookDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !company) return;
    setBooked(true);
  };

  return (
    <div className="flex flex-col bg-[#F8F9FA] min-h-screen">
      
      {/* Hero Banner */}
      <section className="bg-[#232A31] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-[13px] font-extrabold uppercase tracking-widest text-[#FF9500]">
              Custom Sandbox
            </span>
            <h1 className="text-[36px] sm:text-[48px] font-black tracking-tight leading-none text-white">
              Request Your Free CTRM Demo
            </h1>
            <p className="text-slate-300 text-[16px] sm:text-[18px] leading-relaxed">
              Schedule a focused, 1-on-1 walkthrough session loaded with your commodity sector's specific quality parameters and templates.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form and Info */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Col: Scheduler widget */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-8 shadow-xs">
              
              {!booked ? (
                <form onSubmit={handleBookDemo} className="space-y-6">
                  <h3 className="text-xl font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
                    <FiCalendar className="h-5 w-5 text-[#FF9500]" />
                    Book an Interactive Walkthrough
                  </h3>

                  {/* 1. Sector selection */}
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">
                      Step 1: Choose Your Commodity Focus
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {["Cocoa", "Coffee", "Grains", "Sugar"].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSector(s)}
                          className={`py-3 rounded font-bold text-[13px] uppercase border transition-custom ${
                            sector === s 
                              ? "bg-[#FF9500] border-[#FF9500] text-white shadow-md shadow-orange-500/10" 
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Details */}
                  <div className="space-y-4">
                    <label className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">
                      Step 2: Enter Your Professional Details
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-[13px] focus:outline-none focus:border-[#FF9500] focus:bg-white transition-custom"
                        />
                      </div>
                      <div className="space-y-1">
                        <input
                          type="email"
                          required
                          placeholder="Corporate Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-[13px] focus:outline-none focus:border-[#FF9500] focus:bg-white transition-custom"
                        />
                      </div>
                      <div className="space-y-1">
                        <input
                          type="text"
                          required
                          placeholder="Company Name"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-2.5 text-[13px] focus:outline-none focus:border-[#FF9500] focus:bg-white transition-custom"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 3. Time slot selection */}
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">
                      Step 3: Select A Preferred Time Slot
                    </label>
                    <div className="grid grid-cols-2 gap-2 font-mono">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`py-2.5 rounded font-bold text-[12px] border transition-custom flex items-center justify-center gap-2 ${
                            selectedTime === time 
                              ? "bg-slate-900 border-slate-900 text-white" 
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <FiClock className="h-4 w-4 text-[#FF9500]" />
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full bg-[#FF9500] hover:bg-[#E08500] text-white font-extrabold py-3.5 rounded text-[13px] uppercase tracking-wider active:scale-95 transition-custom"
                  >
                    Confirm Walkthrough Booking
                  </button>

                </form>
              ) : (
                <div className="text-center p-8 space-y-6 animate-fade-in font-sans">
                  
                  <div className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                    <FiCheckCircle className="h-10 w-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-[22px] font-black text-slate-900">Walkthrough Session Confirmed!</h3>
                    <p className="text-slate-500 text-[14px] max-w-md mx-auto">
                      Hi <span className="font-bold text-slate-800">{name}</span>, your sandbox walk session has been logged and scheduled in our clearing dashboard.
                    </p>
                  </div>

                  {/* Booking Receipt Ticket */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 max-w-sm mx-auto text-left space-y-3 font-mono text-[12px]">
                    <div className="pb-2.5 border-b border-slate-200 flex justify-between font-sans text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                      <span>Client Demo Ticket</span>
                      <span className="text-[#FF9500]">Confirmed</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Sector Focus:</span>
                      <span className="text-slate-900 font-bold uppercase">{sector} Module</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Date/Time Slot:</span>
                      <span className="text-slate-900 font-bold">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Corporate:</span>
                      <span className="text-slate-900 font-bold truncate max-w-[180px]">{company}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-200 text-slate-400 font-sans leading-normal text-center text-[10.5px]">
                      A confirmation email containing your calendar invitation and live meeting link has been routed to <span className="font-bold text-slate-700">{email}</span>.
                    </div>
                  </div>

                  <button
                    onClick={() => setBooked(false)}
                    className="text-slate-400 hover:text-[#FF9500] text-[12px] uppercase font-bold tracking-wider underline transition-custom focus:outline-none"
                  >
                    Schedule Another Demo
                  </button>

                </div>
              )}

            </div>

            {/* Right Col: Details / Value Props */}
            <div className="lg:col-span-5 space-y-6">
              <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-slate-400 pb-2 border-b border-slate-200 block">
                Why Request a Custom Sandbox?
              </h4>

              <div className="space-y-4 text-[13.5px] text-slate-600 leading-relaxed">
                
                <div className="flex gap-3">
                  <FiCpu className="h-5 w-5 text-[#FF9500] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Preloaded Market Data</span>
                    We load the sandbox with historical differentials, physical premiums, and freight tariffs configured for your exact shipping origins.
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiSliders className="h-5 w-5 text-[#FF9500] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Live Contract Bookings</span>
                    We'll walk you through entering actual physical contracts and demonstrate how the system triggers futures hedges suggestions instantly.
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiAward className="h-5 w-5 text-[#FF9500] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">ERP & Cleared API matching</span>
                    Learn how our clearing APIs post automatic month-end journal accruals to platforms like SAP and MS Dynamics.
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
