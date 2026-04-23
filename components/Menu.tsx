"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

type MenuItem = {
  name: string;
  price: string;
  desc: string;
  popular?: boolean;
  img?: string;
};

type MenuCategory = {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
};

const menuCategories: MenuCategory[] = [
  {
    id: "tacos",
    label: "Tacos",
    emoji: "🌮",
    items: [
      { name: "Steak Tacos", price: "$14", desc: "Grilled carne asada on corn tortillas, cilantro, onion, lime, and salsa verde.", popular: true, img: "/mx_tacos.png" },
      { name: "Pastor Tacos", price: "$12", desc: "Al pastor pork with pineapple, cilantro, and onion on double stacked tortillas.", img: "/mx_tacos.png" },
      { name: "Chicken Tacos", price: "$12", desc: "Grilled seasoned chicken breast with avocado, shredded lettuce, pico de gallo.", img: "/mx_tacos.png" },
    ],
  },
  {
    id: "burritos",
    label: "Burritos",
    emoji: "🌯",
    items: [
      { name: "Burrito Supreme", price: "$16", desc: "Oversized flour tortilla stuffed with seasoned beef, rice, beans, cheese, sour cream.", popular: true, img: "/mx_burrito.png" },
      { name: "Breakfast Burrito", price: "$13", desc: "Scrambled eggs, chorizo, potatoes, jalapeños and cheese wrapped in a warm flour tortilla.", img: "/mx_burrito.png" },
      { name: "Pastor Torta", price: "$14", desc: "Toasted Mexican bread roll with al pastor, avocado, jalapeños, and queso fresco.", img: "/mx_burrito.png" },
    ],
  },
  {
    id: "plates",
    label: "Plates",
    emoji: "🍽️",
    items: [
      { name: "Chicken Enchiladas", price: "$17", desc: "Three corn tortillas filled with shredded chicken in red mole sauce, topped with crema and cotija.", popular: true, img: "/mx_enchiladas.png" },
      { name: "Chicken Fajitas Plate", price: "$19", desc: "Sizzling skillet of grilled chicken & peppers. Served with tortillas, guac, pico de gallo.", img: "/mx_fajitas.png" },
      { name: "Quesadilla", price: "$13", desc: "Grilled flour tortilla with melted Oaxacan cheese, choice of chicken, beef, or veggie.", img: "/mx_fajitas.png" },
    ],
  },
  {
    id: "sides",
    label: "Sides & Extras",
    emoji: "🍚",
    items: [
      { name: "Side of Rice & Beans", price: "$5", desc: "Authentic Mexican rice and slow-cooked charro beans served in ceramic bowls.", img: "/mx_salsa.png" },
      { name: "Pico de Gallo", price: "$4", desc: "Fresh chopped tomato, onion, cilantro and jalapeño with a squeeze of lime.", img: "/mx_salsa.png" },
      { name: "Seafood Tower", price: "$22", desc: "Coastal selection of shrimp, ceviche, and fresh fish served with tortillas and lime.", popular: true, img: "/Shrimp.jpg" },
    ],
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("tacos");
  const [activeItemIdx, setActiveItemIdx] = useState(0);

  const currentCat = menuCategories.find((c) => c.id === activeCategory)!;
  const activeItem = currentCat.items[activeItemIdx];

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setActiveItemIdx(0);
  };

  return (
    <section id="menu" className="py-20 lg:py-28 bg-[#FFF8F0] relative border-t-4 border-[#FDD835]">
      
      {/* Header */}
      <div className="text-center mb-12 px-4">
        <span 
          className="inline-block bg-[#C62828] text-white text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-5"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          🌮 Our Menu
        </span>
        <h2 
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A0A00] uppercase leading-tight"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Flavors of <span className="text-[#C62828]">Mexico</span>
        </h2>
        <p className="text-[#1A0A00]/60 mt-4 text-[15px] max-w-lg mx-auto">
          Every dish made fresh to order. Prices range from $10–$22. Large portions guaranteed.
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`text-[11px] font-black uppercase tracking-[0.15em] px-6 py-3 border-2 transition-all ${
                activeCategory === cat.id
                  ? "bg-[#C62828] border-[#C62828] text-white"
                  : "bg-white border-[#1A0A00]/20 text-[#1A0A00]/70 hover:border-[#C62828] hover:text-[#C62828]"
              }`}
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Featured Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full aspect-[4/3] overflow-hidden border-4 border-[#FDD835]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${activeItem.img}')` }}
              />
              {activeItem.popular && (
                <div className="absolute top-4 left-4">
                  <span className="popular-badge">⭐ Popular</span>
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <div className="text-white font-black text-xl uppercase" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {activeItem.name}
                </div>
                <div className="text-[#FDD835] font-black text-2xl" style={{ fontFamily: "var(--font-montserrat)" }}>
                  {activeItem.price}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right: Item List */}
          <div className="flex flex-col">
            <div className="mb-6 pb-4 border-b-2 border-[#FDD835]">
              <h3 
                className="text-2xl font-black text-[#1A0A00] uppercase flex items-center gap-2"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {currentCat.emoji} {currentCat.label}
              </h3>
            </div>

            <div className="flex flex-col gap-2">
              {currentCat.items.map((item, idx) => (
                <div
                  key={item.name}
                  onClick={() => setActiveItemIdx(idx)}
                  onMouseEnter={() => setActiveItemIdx(idx)}
                  className={`cursor-pointer p-5 border-2 transition-all ${
                    activeItemIdx === idx
                      ? "border-[#C62828] bg-[#C62828]/5"
                      : "border-transparent bg-white hover:border-[#FDD835]"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <h4 
                        className="font-black text-[#1A0A00] text-[15px] uppercase tracking-wide"
                        style={{ fontFamily: "var(--font-montserrat)" }}
                      >
                        {item.name}
                      </h4>
                      {item.popular && (
                        <span className="popular-badge">Popular</span>
                      )}
                    </div>
                    <span 
                      className="font-black text-[#C62828] text-[18px] ml-4 flex-shrink-0"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.price}
                    </span>
                  </div>
                  <p className="text-[#1A0A00]/60 text-[13px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 bg-[#1A0A00] text-white text-center">
              <p className="text-[11px] uppercase tracking-widest font-bold opacity-60 mb-1" style={{ fontFamily: "var(--font-montserrat)" }}>All items include</p>
              <p className="font-black text-[#FDD835] text-[13px] uppercase tracking-wide" style={{ fontFamily: "var(--font-montserrat)" }}>
                Access to Our Famous Salsa Bar 🫙
              </p>
            </div>

            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="mt-4 bg-[#C62828] hover:bg-[#EF5350] text-white text-[11px] font-black uppercase tracking-[0.2em] px-8 py-5 transition-colors text-center"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              📍 Visit Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
