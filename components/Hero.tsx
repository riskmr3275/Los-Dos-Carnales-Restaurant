"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const slides = [
  { 
    img: "/mx_tacos.png", 
    badge: "🌮 Fan Favorite",
    title: "Authentic Mexican\nFlavor in Every Bite",
    desc: "Hand-crafted steak tacos, loaded burritos, sizzling fajitas — made fresh daily with the boldest Mexican spices." 
  },
  { 
    img: "/mx_fajitas.png", 
    badge: "🔥 Must Try",
    title: "Sizzling Chicken\nFajitas Plate",
    desc: "Grilled chicken strips with colorful bell peppers on a cast iron skillet — a fiesta in every bite. Served with fresh tortillas." 
  },
  { 
    img: "/mx_interior.png", 
    badge: "🏡 Dine In",
    title: "Authentic Vibes,\nWarm Hospitality",
    desc: "Step into the colors of Mexico. Our restaurant brings the heart and soul of Mexican street food culture to Oakhurst, CA." 
  },
  { 
    img: "/mx_burrito.png", 
    badge: "💚 Bestseller",
    title: "Burrito Supreme\n— King Size",
    desc: "Our famous oversized burrito stuffed with seasoned beef, rice, beans, and melted cheese. One burrito, infinite satisfaction." 
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((p) => (p === slides.length - 1 ? 0 : p + 1));
  const prevSlide = () => setCurrentSlide((p) => (p === 0 ? slides.length - 1 : p - 1));

  useEffect(() => {
    const t = setInterval(nextSlide, 6500);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="flex flex-col">
      
      {/* Main Hero Slider */}
      <section id="home" className="w-full relative h-[560px] lg:h-[720px] bg-[#1A0A00] overflow-hidden">
        
        {/* Background Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slides[currentSlide].img}')` }}
          />
        </AnimatePresence>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
        
        {/* Decorative Mexican border stripe at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#C62828] via-[#FDD835] to-[#2E7D32] z-20" />

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-[#FDD835] hover:bg-[#C62828] transition-all z-30"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={2} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-[#FDD835] hover:bg-[#C62828] transition-all z-30"
        >
          <ChevronRight className="w-6 h-6" strokeWidth={2} />
        </button>

        {/* Slide dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? "w-8 bg-[#FDD835]" : "w-2 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>

        {/* Slide Content */}
        <div className="relative z-20 w-full h-full flex flex-col justify-center px-8 lg:px-20 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col items-start"
            >
              {/* Badge */}
              <span 
                className="bg-[#C62828] text-white text-[10px] font-black tracking-[0.2em] uppercase px-4 py-2 mb-6 inline-block"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {slides[currentSlide].badge}
              </span>

              <h1 
                className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.05] uppercase mb-6 whitespace-pre-line" 
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {slides[currentSlide].title.split('\n').map((line, i) => (
                  <span key={i}>
                    {i === 1 ? <span className="text-[#FDD835]">{line}</span> : line}
                    {i === 0 && <br />}
                  </span>
                ))}
              </h1>

              <p className="max-w-lg text-[14px] sm:text-[15px] leading-relaxed text-white/80 mb-10">
                {slides[currentSlide].desc}
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollTo("menu")}
                  className="bg-[#C62828] hover:bg-[#EF5350] text-white text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-colors"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  🌮 View Menu
                </button>
                <button
                  onClick={() => scrollTo("contact")}
                  className="border-2 border-[#FDD835] text-[#FDD835] hover:bg-[#FDD835] hover:text-[#1A0A00] text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-all"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  📍 Visit Us
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <div className="w-full bg-[#FDD835] py-5 px-6">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 lg:gap-16">
          {[
            { icon: "⭐", num: "4.5/5", label: "Rating (389 Reviews)" },
            { icon: "🌮", num: "$10–$20", label: "Price Per Person" },
            { icon: "🕐", num: "8:00 AM", label: "Opens Daily" },
            { icon: "🛵", num: "Dine-In & Takeaway", label: "No Delivery" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <div className="font-black text-[#1A0A00] text-sm uppercase tracking-wide" style={{ fontFamily: "var(--font-montserrat)" }}>{stat.num}</div>
                <div className="text-[#1A0A00]/60 text-[10px] font-bold uppercase tracking-widest" style={{ fontFamily: "var(--font-montserrat)" }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Check Out Menu Banner */}
      <section 
        className="w-full relative h-[340px] lg:h-[420px] bg-[#1A0A00] overflow-hidden"
        style={{ backgroundImage: "url('/mx_enchiladas.png')", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C62828] via-[#FDD835] to-[#2E7D32]" />
        
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-white px-4">
          <span 
            className="text-[#FDD835] text-[11px] font-black uppercase tracking-[0.3em] mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Authentic &amp; Fresh
          </span>
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white mb-8 text-center leading-tight" 
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Taste the <span className="text-[#FDD835]">Real</span> Mexico
          </h2>
          <button 
            onClick={() => scrollTo("menu")}
            className="bg-[#C62828] hover:bg-[#EF5350] text-white text-[11px] font-black uppercase tracking-[0.2em] px-12 py-5 transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Explore Full Menu
          </button>
        </div>
      </section>
    </div>
  );
}
