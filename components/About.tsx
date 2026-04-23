"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const highlights = [
  { emoji: "🌿", title: "Fresh Daily", desc: "Every ingredient sourced fresh each morning — no shortcuts, only authentic flavors." },
  { emoji: "🫙", title: "House-Made Salsas", desc: "Our legendary salsa bar features 6+ varieties made in-house with roasted chiles." },
  { emoji: "🤌", title: "Generous Portions", desc: "We're known for large, filling plates — you'll never leave hungry. Guaranteed." },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: containerRef, 
    offset: ["start end", "end start"] 
  });

  const yImg1 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const yImg2 = useTransform(scrollYProgress, [0, 1], ["15%", "0%"]);

  return (
    <section id="about" ref={containerRef} className="py-24 lg:py-36 bg-white relative overflow-hidden">
      
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C62828] via-[#FDD835] to-[#2E7D32]" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Parallax Images */}
          <div className="lg:col-span-5 relative h-[500px] sm:h-[600px] w-full flex items-center justify-center">
            <motion.div 
              style={{ y: yImg1 }}
              className="absolute left-0 top-8 w-[62%] h-[65%] overflow-hidden shadow-2xl border-4 border-white"
            >
              <Image
                src="/mx_interior.png"
                alt="Los Dos Carnales restaurant interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </motion.div>

            <motion.div 
              style={{ y: yImg2 }}
              className="absolute right-0 bottom-8 w-[62%] h-[65%] overflow-hidden shadow-2xl border-4 border-[#FDD835]"
            >
              <Image
                src="/mx_tacos.png"
                alt="Authentic steak tacos"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </motion.div>
            
            {/* Badge */}
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 z-30 bg-[#C62828] text-white p-5 shadow-xl border-2 border-[#FDD835] text-center hidden sm:block">
              <div className="text-3xl font-black" style={{ fontFamily: "var(--font-montserrat)" }}>4.5★</div>
              <div className="text-[9px] font-bold uppercase tracking-widest mt-1 opacity-80" style={{ fontFamily: "var(--font-montserrat)" }}>389 Reviews</div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-6 lg:col-start-7">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
            >
              <span 
                className="inline-block bg-[#FDD835] text-[#1A0A00] text-[10px] font-black uppercase tracking-[0.3em] px-4 py-2 mb-6"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Our Story
              </span>
              
              <h2
                className="text-4xl lg:text-5xl xl:text-6xl font-black text-[#1A0A00] mb-6 leading-[1.05] uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Where Mexico <span className="text-[#C62828]">Meets</span> Your Table
              </h2>

              <p className="text-[#1A0A00]/70 text-[1rem] leading-relaxed mb-6">
                At <strong>Los Dos Carnales</strong>, we bring the vibrant, bold flavors of authentic Mexican street food straight to Oakhurst, California. Our recipes are rooted in tradition — slow-cooked meats, hand-pressed tortillas, and salsas made fresh every single day.
              </p>
              <p className="text-[#1A0A00]/70 text-[1rem] leading-relaxed mb-10">
                Whether you're stopping in before hitting Yosemite or settling in for a family dinner, we promise flavors that transport you straight to the heart of Mexico.
              </p>

              {/* Feature bubbles */}
              <div className="flex flex-col gap-4 mb-10">
                {highlights.map((h) => (
                  <div key={h.title} className="flex items-start gap-4 p-4 bg-[#FFF8F0] border border-[#FDD835]/30 hover:border-[#C62828]/40 transition-colors">
                    <span className="text-2xl mt-0.5">{h.emoji}</span>
                    <div>
                      <div className="font-black text-[#1A0A00] text-[13px] uppercase tracking-wide mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>{h.title}</div>
                      <div className="text-[#1A0A00]/60 text-[13px] leading-relaxed">{h.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                  className="bg-[#C62828] hover:bg-[#EF5350] text-white text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-colors"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  🌮 View Menu
                </button>
                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="border-2 border-[#1A0A00] text-[#1A0A00] hover:bg-[#1A0A00] hover:text-[#FDD835] text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-all"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  📍 Find Us
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
