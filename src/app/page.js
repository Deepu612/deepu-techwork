"use client";

import { useState, useEffect } from "react";
import { FiMail, FiPhone, FiX, FiArrowRight, FiCpu, FiCheckCircle, FiLayers, FiShoppingCart, FiCode } from "react-icons/fi";

export default function Home() {
  const [openContact, setOpenContact] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const banners = [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=80",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-100">

      {/* ---------------------------------------------------- */}
      {/* PROFESSIONAL HEADER */}
      {/* ---------------------------------------------------- */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6">
          
          {/* Professional Logo - UPDATED */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-emerald-600 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <FiCode className="text-white text-2xl" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Deepu<span className="text-emerald-600">Techwork</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-emerald-600 transition">Services</a>
            <a href="#" className="hover:text-emerald-600 transition">Portfolio</a>
            <button
              onClick={() => setOpenContact(true)}
              className="px-6 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-emerald-600 transition-all shadow-md active:scale-95"
            >
              Start a Project
            </button>
          </nav>
        </div>
      </header>

      {/* ---------------------------------------------------- */}
      {/* HERO SECTION WITH OVERLAY */}
      {/* ---------------------------------------------------- */}
      <section className="relative h-[85vh] w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
          <img
            src={banners[activeSlide]}
            className="h-full w-full object-cover scale-105 animate-subtle-zoom"
            alt="Banner"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-emerald-400 uppercase bg-emerald-400/10 border border-emerald-400/20 rounded-full">
              Full-Stack Excellence
            </span>
            <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
              Engineering <span className="text-emerald-500">Digital</span> Future.
            </h2>
            <p className="text-lg md:text-xl mt-6 text-slate-300 leading-relaxed max-w-xl">
              Specialized in high-performance React applications, scalable Node.js backends, and conversion-optimized Shopify experiences.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button 
                onClick={() => setOpenContact(true)}
                className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition flex items-center gap-2 group shadow-xl shadow-emerald-600/20"
              >
                Let's Talk <FiArrowRight className="group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* SERVICES SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-emerald-600 font-bold tracking-wide uppercase text-sm mb-2">Expertise</h2>
            <h3 className="text-4xl font-bold text-slate-900 leading-tight">Premium development services tailored for growth.</h3>
          </div>
          <p className="text-slate-500 max-w-sm">3+ years of turning complex problems into simple, beautiful digital products.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <FiLayers />,
              title: "Modern Full-Stack",
              desc: "Building high-speed web apps using Next.js, React, and Laravel with a focus on UX.",
            },
            {
              icon: <FiShoppingCart />,
              title: "E-Commerce Growth",
              desc: "Custom Shopify themes and apps designed to maximize your online store sales.",
            },
            {
              icon: <FiCheckCircle />,
              title: "API Architectures",
              desc: "Secure, reliable, and lightning-fast backend systems using Node.js & Express.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-white p-10 rounded-3xl border border-slate-100 hover:border-emerald-200 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors mb-6">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* PREMIUM FOOTER */}
      {/* ---------------------------------------------------- */}
      <footer className="bg-[#0B1120] text-slate-400 pt-20 pb-10 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Brand & Bio - UPDATED */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-emerald-600 p-1.5 rounded-lg">
                  <FiCode className="text-white text-xl" />
                </div>
                <span className="text-white text-xl font-bold tracking-tight">
                  Deepu<span className="text-emerald-500">Techwork</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Helping brands scale through high-performance web development and 
                data-driven digital strategies. 3+ years of excellence.
              </p>
              <div className="flex gap-4">
                {['twitter', 'linkedin', 'github'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all duration-300 border border-slate-700/50">
                    <span className="capitalize text-xs">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-6">Services</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-emerald-400 transition">Custom Web Apps</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition">Shopify Development</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition">Backend Architecture</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition">UI/UX Optimization</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-6">Get in Touch</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <FiMail className="text-emerald-500" />
                  <span>thakurdipu1234@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiPhone className="text-emerald-500" />
                  <span>+91 78149 22688</span>
                </li>
                <li className="text-slate-500 leading-relaxed">
                  Available for worldwide <br /> freelance opportunities.
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
              <p className="text-sm mb-4">Subscribe to get the latest tech insights.</p>
              <form className="relative">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
                />
                <button className="absolute right-2 top-2 bg-emerald-600 p-1.5 rounded-lg text-white hover:bg-emerald-700 transition">
                  <FiArrowRight />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wider uppercase">
            <p>© {new Date().getFullYear()} DeepuTechwork. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ---------------------------------------------------- */}
      {/* CONTACT POPUP */}
      {/* ---------------------------------------------------- */}
      {openContact && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex justify-center items-center z-[100] p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 relative animate-in fade-in zoom-in duration-300">
            
            <button 
              onClick={() => setOpenContact(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 transition"
            >
              <FiX size={20} />
            </button>

            <h3 className="text-3xl font-bold text-slate-900 mb-2">Let's Connect</h3>
            <p className="text-slate-500 mb-8 text-sm">Fill out the form and we'll get back to you within 24 hours.</p>

            <form className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border-none ring-1 ring-slate-200 p-3 mt-1 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
                <input
                  type="email"
                  placeholder="hello@company.com"
                  className="w-full bg-slate-50 border-none ring-1 ring-slate-200 p-3 mt-1 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your project..."
                  className="w-full bg-slate-50 border-none ring-1 ring-slate-200 p-3 mt-1 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none transition resize-none"
                />
              </div>

              <button className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 transition-all active:scale-95">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}