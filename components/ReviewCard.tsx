"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
  author: string;
  rating: number;
  text: string;
  date?: string;
  index?: number;
}

export default function ReviewCard({ author, rating, text, date, index = 0 }: ReviewCardProps) {
  const initials = author
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex-shrink-0 w-72 sm:w-80 bg-white border border-stone-200 rounded-2xl p-6 hover:border-amber-200 hover:shadow-soft transition-all duration-300"
    >
      {/* Quote icon */}
      <Quote className="w-8 h-8 text-amber-600/20 mb-4" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? "text-amber-500 fill-amber-500" : "text-stone-200"}`}
          />
        ))}
      </div>

      {/* Text */}
      <p className="text-stone-600 text-sm leading-relaxed mb-6 font-medium">&quot;{text}&quot;</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 text-sm font-bold border border-amber-200">
          {initials}
        </div>
        <div>
          <div className="text-stone-900 font-bold text-sm">{author}</div>
          {date && <div className="text-stone-500 text-xs font-medium">{date}</div>}
        </div>
      </div>
    </motion.div>
  );
}
