"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Info } from "lucide-react";

const contactInfo = [
  { 
    icon: MapPin, 
    label: "Address", 
    value: "40470 CA-41, Oakhurst, California 93644", 
    href: "https://maps.google.com/?q=40470+CA-41+Oakhurst+CA+93644",
    color: "#C62828"
  },
  { 
    icon: Phone, 
    label: "Phone", 
    value: "+1 (559) 641-2477", 
    href: "tel:+15596412477",
    color: "#2E7D32"
  },
  { 
    icon: Clock, 
    label: "Hours", 
    value: "Open Daily from 8:00 AM", 
    href: undefined,
    color: "#F9A825"
  },
  { 
    icon: Info, 
    label: "Services", 
    value: "Dine-In ✅  ·  Takeaway ✅  ·  Delivery ❌", 
    href: undefined,
    color: "#1A0A00"
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="py-20 lg:py-28 bg-[#FFF8F0] border-t-4 border-[#FDD835]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span 
            className="inline-block bg-[#C62828] text-white text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            📍 Find Us
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-[#1A0A00] uppercase"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Visit Us in <span className="text-[#C62828]">Oakhurst</span>
          </h2>
          <p className="text-[#1A0A00]/60 mt-4 text-[15px] max-w-lg mx-auto">
            Gateway to Yosemite. Right on CA-41 — easy to find, impossible to forget.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Left: Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-4 bg-white border-2 border-transparent hover:border-[#FDD835] p-5 transition-all group"
              >
                <div 
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0 text-white"
                  style={{ backgroundColor: item.color }}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <div 
                    className="text-[#1A0A00]/50 text-[10px] uppercase tracking-[0.2em] mb-0.5 font-bold"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {item.label}
                  </div>
                  {item.href ? (
                    <a 
                      href={item.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#1A0A00] font-bold hover:text-[#C62828] transition-colors text-[14px]"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span 
                      className="text-[#1A0A00] font-bold text-[14px]"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.value}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}

            {/* CTA Block */}
            <div className="bg-[#1A0A00] p-8 text-center mt-2">
              <p 
                className="text-[#FDD835] text-[11px] font-black uppercase tracking-[0.2em] mb-3"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                No Reservations Needed
              </p>
              <h3 
                className="text-white font-black text-xl uppercase mb-4"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Just Walk In & We&apos;ll Take Care of You 🌮
              </h3>
              <a
                href="https://maps.google.com/?q=40470+CA-41+Oakhurst+CA+93644"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#C62828] hover:bg-[#EF5350] text-white text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                📍 Get Directions
              </a>
            </div>
          </motion.div>

          {/* Right: Map + Pricing */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <div className="overflow-hidden border-4 border-[#FDD835] flex-1 min-h-[340px]">
              <iframe
                title="Los Dos Carnales Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3148.5!2d-119.6477!3d37.3232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8096f87a1f24e0b1%3A0x5c8ac8d44d4fac3d!2s40470%20CA-41%2C%20Oakhurst%2C%20CA%2093644!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="380"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Price range card */}
            <div className="bg-[#2E7D32] text-white p-6 flex items-center justify-between">
              <div>
                <div 
                  className="text-[10px] font-black uppercase tracking-widest text-white/60 mb-1"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Price Range
                </div>
                <div 
                  className="text-3xl font-black text-[#FDD835]"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  $10 – $20
                </div>
                <div className="text-white/70 text-[12px] mt-1">Per person — generous portions</div>
              </div>
              <div className="text-5xl">🌮</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
