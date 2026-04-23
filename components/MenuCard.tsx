"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

interface MenuCardProps {
  name: string;
  price?: string | number;
  description?: string;
  category: string;
  isVeg?: boolean;
  index?: number;
}

const categoryColors: Record<string, string> = {
  Starters: "from-orange-800 to-amber-900",
  "Main Course": "from-red-900 to-stone-900",
  Pasta: "from-yellow-900 to-amber-950",
  Burgers: "from-amber-900 to-orange-950",
  Drinks: "from-teal-900 to-stone-950",
  Dessert: "from-pink-900 to-stone-900",
};

export default function MenuCard({ name, price, description, category, isVeg = false, index = 0 }: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group relative bg-white border border-stone-100 rounded-2xl overflow-hidden shadow-sm hover:border-amber-200 hover:shadow-xl hover:shadow-amber-900/5 transition-all duration-300 cursor-default"
    >
      {/* Color band top */}
      <div className={`h-1.5 bg-gradient-to-r ${categoryColors[category] ?? "from-amber-600 to-amber-700"}`} />

      <div className="p-5">
        {/* Veg badge */}
        {isVeg && (
          <div className="inline-flex items-center gap-1 bg-green-900/40 border border-green-700/40 text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
            <Leaf className="w-3 h-3" />
            Vegetarian
          </div>
        )}

        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-stone-900 font-bold text-base group-hover:text-amber-700 transition-colors leading-snug">
              {name}
            </h3>
            {description && (
              <p className="text-stone-600 text-sm mt-1.5 leading-relaxed line-clamp-2">{description}</p>
            )}
          </div>
          {price && (
            <span className="text-amber-700 font-bold text-lg flex-shrink-0">
              {typeof price === "number" ? `$${price}` : price}
            </span>
          )}
        </div>

        {/* Category badge */}
        <div className="mt-4 pt-4 border-t border-stone-100">
          <span className="text-stone-500 font-medium text-[11px] uppercase tracking-wider">{category}</span>
        </div>
      </div>
    </motion.div>
  );
}
