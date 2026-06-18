"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiActivity } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navigation = [
    { name: "Solutions", href: "/solutions" },
    { name: "Services", href: "/services" },
    { name: "Pricing", href: "/pricing" },
    { name: "Cases", href: "/cases" },
    { name: "News", href: "/news" },
    { name: "Knowledge", href: "/knowledge" },
    { name: "About us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-header border-b border-white/5 transition-custom">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Orange Square Logo Mark */}
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FF9500] shadow-md shadow-orange-500/20 group-hover:scale-105 transition-custom">
              {/* Sleek agricultural crop + trade vector */}
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                className="h-7 w-7 text-white stroke-2" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M12 3c-1.5 3-4.5 4.5-4.5 9s3 6 4.5 9M12 3c1.5 3 4.5 4.5 4.5 9s-3 6-4.5 9" />
                <circle cx="12" cy="12" r="2" fill="white" />
              </svg>
            </div>
            
            {/* Logo Text & Tagline */}
            <div className="flex flex-col">
              <div className="text-[24px] font-bold tracking-tight text-[#FF9500] leading-none">
                agri<span className="font-extrabold text-[#FF9500]">CTRM</span>
              </div>
              <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#FF9500]/70 mt-0.5 leading-none">
                a CTRM solution
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-x-8">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-[15px] font-bold uppercase tracking-wider transition-custom hover:text-[#FF9500] ${
                    isActive ? "text-[#FF9500]" : "text-white"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            {user?.role === "admin" && (
              <Link
                href="/admin/dashboard"
                className={`text-[15px] font-bold uppercase tracking-wider transition-custom text-amber-500 hover:text-amber-400 ${
                  pathname === "/admin/dashboard" ? "underline underline-offset-4" : ""
                }`}
              >
                Dashboard
              </Link>
            )}
          </nav>

          {/* Call To Action & Auth Info */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <>
                <span className="text-[14px] font-bold text-white/90 flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/5">
                  <i className="fas fa-user text-[#FF9500]"></i>
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="inline-flex items-center justify-center bg-transparent border border-white/20 hover:border-white/40 hover:bg-white/5 text-white px-5 py-2.5 text-[14px] font-extrabold uppercase tracking-wide rounded-sm active:scale-95 transition-custom cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-[15px] font-bold uppercase tracking-wider text-white hover:text-[#FF9500] transition-custom mr-2"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center bg-[#FF9500] hover:bg-[#E08500] text-white px-6 py-2.5 text-[14px] font-extrabold uppercase tracking-wide rounded-sm shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 active:scale-95 transition-custom"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 focus:outline-none transition-custom"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden glass-header border-t border-white/5 py-4 px-4 space-y-3 animate-fade-in">
          <div className="flex flex-col gap-y-3">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-md text-[16px] font-bold uppercase tracking-wider transition-custom hover:bg-white/5 ${
                    isActive ? "text-[#FF9500] bg-white/5" : "text-white"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            {user?.role === "admin" && (
              <Link
                href="/admin/dashboard"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-md text-[16px] font-bold uppercase tracking-wider text-amber-500 hover:bg-white/5 ${
                  pathname === "/admin/dashboard" ? "bg-white/5" : ""
                }`}
              >
                Admin Dashboard
              </Link>
            )}

            <div className="pt-4 border-t border-white/10 px-4">
              {user ? (
                <div className="flex flex-col gap-3">
                  <div className="text-[15px] font-bold text-white/90 flex items-center gap-2 py-1">
                    <i className="fas fa-user text-[#FF9500]"></i>
                    {user.name} ({user.role})
                  </div>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      logout();
                    }}
                    className="block w-full text-center bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 text-[14px] font-extrabold uppercase tracking-wide rounded-sm transition-custom cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 text-[14px] font-extrabold uppercase tracking-wide rounded-sm transition-custom"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center bg-[#FF9500] hover:bg-[#E08500] text-white py-3.5 text-[14px] font-extrabold uppercase tracking-wide rounded-sm transition-custom"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
