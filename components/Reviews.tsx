"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    author: "Maria G.",
    location: "Fresno, CA",
    rating: 5,
    text: "The steak tacos are hands-down the best in the entire Sierra Nevada area. The salsa bar alone is worth the trip — 6 different salsas, all homemade and incredible.",
    date: "March 2025",
    avatar: "MG",
  },
  {
    author: "James R.",
    location: "Los Angeles, CA",
    rating: 5,
    text: "Stopped here on the way to Yosemite and I'm so glad we did. The Burrito Supreme was MASSIVE — easily shareable. Prices are very reasonable for the portion sizes.",
    date: "February 2025",
    avatar: "JR",
  },
  {
    author: "Sarah K.",
    location: "Oakhurst, CA",
    rating: 5,
    text: "This is our family's go-to spot every weekend. The chicken fajitas are sizzling hot and the tortillas are fresh. The staff treats you like family. 5 stars every single time!",
    date: "January 2025",
    avatar: "SK",
  },
  {
    author: "Carlos M.",
    location: "Madera, CA",
    rating: 5,
    text: "As a Mexican-American, I'm very picky about authentic food. Los Dos Carnales passes with flying colors. The pastor torta reminded me of street food back home in Jalisco.",
    date: "December 2024",
    avatar: "CM",
  },
  {
    author: "Lisa T.",
    location: "San Jose, CA",
    rating: 4,
    text: "Amazing enchiladas in mole sauce! The guacamole is freshly made every time. Excellent value — you get SO much food. Definitely recommend for anyone passing through Oakhurst.",
    date: "November 2024",
    avatar: "LT",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-4 h-4 ${s <= rating ? "text-[#FDD835] fill-[#FDD835]" : "text-white/20"}`}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [active, setActive] = useState(0);

  const next = () => setActive((p) => (p === reviews.length - 1 ? 0 : p + 1));
  const prev = () => setActive((p) => (p === 0 ? reviews.length - 1 : p - 1));

  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#C62828] relative overflow-hidden">
      
      {/* Mexican pattern decoration */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "repeating-linear-gradient(45deg, #FDD835 0, #FDD835 1px, transparent 0, transparent 50%)",
        backgroundSize: "20px 20px"
      }} />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1A0A00] via-[#FDD835] to-[#1A0A00]" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1A0A00] via-[#FDD835] to-[#1A0A00]" />

      <div className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-14">
          <span 
            className="inline-block bg-[#FDD835] text-[#1A0A00] text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            What Our Guests Say
          </span>
          <h2 
            className="text-4xl sm:text-5xl font-black text-white uppercase"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            ⭐ 4.5 / 5 — 389 <span className="text-[#FDD835]">Reviews</span>
          </h2>
        </div>

        {/* Review Carousel */}
        <div className="relative">
          <div className="min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full bg-white/10 border border-white/20 p-8 lg:p-12 text-center"
              >
                <StarRating rating={reviews[active].rating} />
                
                <p 
                  className="text-white text-xl sm:text-2xl lg:text-3xl leading-relaxed italic mt-6 mb-8"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  &ldquo;{reviews[active].text}&rdquo;
                </p>

                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-[#FDD835] rounded-full flex items-center justify-center font-black text-[#1A0A00] text-sm" style={{ fontFamily: "var(--font-montserrat)" }}>
                    {reviews[active].avatar}
                  </div>
                  <div className="text-left">
                    <div className="text-white font-black text-[13px] uppercase tracking-wide" style={{ fontFamily: "var(--font-montserrat)" }}>{reviews[active].author}</div>
                    <div className="text-white/50 text-[11px] uppercase tracking-widest font-bold" style={{ fontFamily: "var(--font-montserrat)" }}>{reviews[active].location} · {reviews[active].date}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-8 mt-8">
            <button 
              onClick={prev}
              className="w-12 h-12 flex items-center justify-center border-2 border-white/30 text-white/60 hover:text-white hover:border-[#FDD835] hover:bg-[#FDD835]/10 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActive(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${active === idx ? "w-8 bg-[#FDD835]" : "w-2 bg-white/30 hover:bg-white/60"}`}
                />
              ))}
            </div>

            <button 
              onClick={next}
              className="w-12 h-12 flex items-center justify-center border-2 border-white/30 text-white/60 hover:text-white hover:border-[#FDD835] hover:bg-[#FDD835]/10 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a 
            href="https://maps.google.com/?q=Los+Dos+Carnales+Restaurant+Oakhurst+CA" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-[#FDD835] text-[#FDD835] hover:bg-[#FDD835] hover:text-[#1A0A00] text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 transition-all"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Leave Us a Review ⭐
          </a>
        </div>
      </div>
    </section>
  );
}
