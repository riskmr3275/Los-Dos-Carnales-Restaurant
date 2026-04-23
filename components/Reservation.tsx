"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import Image from "next/image";

const services = [
  {
    icon: "🪑",
    title: "Dine-In",
    available: true,
    desc: "Enjoy your meal in our vibrant Mexican dining room. Family-friendly, walk-ins welcome — no reservations needed.",
    color: "#2E7D32",
  },
  {
    icon: "🥡",
    title: "Takeaway",
    available: true,
    desc: "Order at the counter and take your favorite Mexican food to go. Perfect for picnics at Yosemite!",
    color: "#C62828",
  },
  {
    icon: "🛵",
    title: "Delivery",
    available: false,
    desc: "We currently do not offer delivery. Please visit us in person or call ahead for takeaway orders.",
    color: "#555",
  },
];

export default function Reservation() {
  return (
    <section id="reservations" className="py-20 lg:py-28 bg-[#1A0A00] relative overflow-hidden">
      
      {/* Flag stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C62828] via-[#FDD835] to-[#2E7D32]" />

      {/* Background taco image faded */}
      <div className="absolute inset-0 opacity-10">
        <Image src="/mx_fajitas.png" alt="" fill className="object-cover" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <span 
            className="inline-block bg-[#FDD835] text-[#1A0A00] text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            How to Visit Us
          </span>
          <h2 
            className="text-4xl sm:text-5xl font-black text-white uppercase leading-tight"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our <span className="text-[#FDD835]">Services</span>
          </h2>
          <p className="text-white/60 mt-4 text-[15px] max-w-lg mx-auto">
            Walk in, sit down, and get ready for an authentic fiesta. No reservations required.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col p-8 border-2 transition-all ${
                s.available
                  ? "border-[#FDD835]/30 bg-white/5 hover:border-[#FDD835]/80"
                  : "border-white/10 bg-white/3 opacity-60"
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-4xl">{s.icon}</span>
                <div 
                  className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 ${
                    s.available ? "bg-[#2E7D32] text-white" : "bg-white/20 text-white/50"
                  }`}
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {s.available
                    ? <><Check className="w-3 h-3" /> Available</>
                    : <><X className="w-3 h-3" /> Not Available</>
                  }
                </div>
              </div>
              <h3 
                className="text-white font-black text-xl uppercase mb-3"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {s.title}
              </h3>
              <p className="text-white/50 text-[13px] leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="bg-[#C62828] p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 
              className="text-white font-black text-2xl lg:text-3xl uppercase mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Ready to Order? Call Ahead!
            </h3>
            <p className="text-white/70 text-[14px]">Skip the wait — call us for takeaway and we&apos;ll have it ready when you arrive.</p>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <a
              href="tel:+15596412477"
              className="bg-[#FDD835] hover:bg-yellow-300 text-[#1A0A00] text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-colors"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              📞 Call Now
            </a>
            <a
              href="https://maps.google.com/?q=40470+CA-41+Oakhurst+CA"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white hover:bg-white hover:text-[#C62828] text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-all"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              📍 Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
