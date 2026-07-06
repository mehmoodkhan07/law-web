"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface AccordionItem {
  id: string | number;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export default function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Set<string | number>>(new Set());

  const toggleItem = (id: string | number) => {
    const next = new Set(openIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      if (!allowMultiple) {
        next.clear();
      }
      next.add(id);
    }
    setOpenIds(next);
  };

  return (
    <div className="space-y-4 w-full">
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        return (
          <div
            key={item.id}
            className="border-b border-luxury-gold/10 pb-4 transition-colors duration-300 hover:border-luxury-gold/30"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex justify-between items-center text-left py-3 cursor-pointer group focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-lg md:text-xl text-warm-white group-hover:text-luxury-gold transition-colors duration-300">
                {item.title}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="text-luxury-gold-muted group-hover:text-luxury-gold"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-2 pb-4 text-soft-gray text-sm md:text-base font-sans leading-relaxed">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
