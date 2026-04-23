"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const salsas = [
  { name: "Salsa Roja", heat: 3, desc: "Classic fire-roasted red tomato salsa. Rich, smoky and deeply satisfying.", color: "#C62828" },
  { name: "Salsa Verde", heat: 2, desc: "Tangy tomatillo and jalapeño green salsa with bright citrus notes.", color: "#2E7D32" },
  { name: "Habanero Mango", heat: 5, desc: "Our hottest salsa — sweet mango with scorching habanero heat.", color: "#F9A825" },
  { name: "Guacamole", heat: 0, desc: "Fresh Hass avocados mashed with lime, cilantro, onion, and tomato.", color: "#558B2F" },
  { name: "Black Bean Dip", heat: 1, desc: "Creamy slow-cooked black beans with cumin and cotija cheese.", color: "#4E342E" },
  { name: "Pico de Gallo", heat: 1, desc: "Chunky fresh tomato, onion, jalapeño and cilantro with lime juice.", color: "#E53935" },
];

const features = [
  { emoji: "🌮", title: "Steak Tacos", desc: "Grilled carne asada on fresh corn tortillas — our most popular item.", img: "/mx_tacos.png" },
  { emoji: "🫕", title: "Chicken Fajitas", desc: "Sizzling cast-iron fajitas with colorful peppers and warm tortillas.", img: "/mx_fajitas.png" },
  { emoji: "🌯", title: "Burrito Supreme", desc: "Massive burritos stuffed to the brim — impossible to finish alone.", img: "/mx_burrito.png" },
];

export default function Features() {
  return (
    <>
      {/* Signature Dishes Feature Strip */}
      <section id="features" className="py-20 bg-white border-t-4 border-[#FDD835]">
        <div className="text-center mb-12 px-4">
          <span 
            className="inline-block bg-[#FDD835] text-[#1A0A00] text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Signature Dishes
          </span>
          <h2 
            className="text-4xl sm:text-5xl font-black text-[#1A0A00] uppercase"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Why People <span className="text-[#C62828]">Love Us</span>
          </h2>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col group cursor-pointer fiesta-card"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image 
                  src={f.img} 
                  alt={f.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute top-4 left-4 bg-[#C62828] text-white text-2xl w-12 h-12 flex items-center justify-center font-black">
                  {f.emoji}
                </div>
              </div>
              <div className="p-6 border-t-4 border-[#FDD835]">
                <h3 
                  className="text-[15px] font-black text-[#1A0A00] uppercase tracking-widest mb-2"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {f.title}
                </h3>
                <p className="text-[#1A0A00]/60 text-[13px] leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Salsa Bar Feature Section */}
      <section className="py-20 lg:py-28 bg-[#1A0A00] relative overflow-hidden">
        {/* Background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/mx_salsa.png')" }}
        />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C62828] via-[#FDD835] to-[#2E7D32]" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2E7D32] via-[#FDD835] to-[#C62828]" />
        
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-14">
            <span 
              className="inline-block bg-[#FDD835] text-[#1A0A00] text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-5"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              A Los Dos Carnales Signature
            </span>
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-tight"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              The Famous <span className="text-[#FDD835]">Salsa Bar</span> 🫙
            </h2>
            <p className="text-white/60 mt-4 text-[15px] max-w-xl mx-auto">
              Every table gets complimentary access to our legendary salsa bar — 6 housemade varieties, freshly prepared each morning.
            </p>
          </div>

          {/* Salsa Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {salsas.map((salsa, i) => (
              <motion.div
                key={salsa.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 hover:border-[#FDD835]/50 hover:bg-white/10 transition-all p-6 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="w-5 h-5 rounded-full flex-shrink-0 border-2 border-white/30"
                    style={{ backgroundColor: salsa.color }}
                  />
                  <h3 
                    className="text-white font-black text-[13px] uppercase tracking-wide group-hover:text-[#FDD835] transition-colors"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {salsa.name}
                  </h3>
                  {salsa.heat > 0 && (
                    <span className="ml-auto text-sm">
                      {"🌶️".repeat(Math.min(salsa.heat, 5))}
                    </span>
                  )}
                </div>
                <p className="text-white/50 text-[13px] leading-relaxed">{salsa.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Salsa bar big image */}
          <div className="relative w-full aspect-[21/9] overflow-hidden border-4 border-[#FDD835]">
            <Image src="/mx_salsa.png" alt="Los Dos Carnales Salsa Bar" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div>
                <p 
                  className="text-[#FDD835] text-[11px] font-black uppercase tracking-[0.3em] mb-2"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Included with every order
                </p>
                <p 
                  className="text-white font-black text-2xl uppercase"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Unlimited Chips & Salsa Bar Access
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
