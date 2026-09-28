"use client"

import { motion } from "framer-motion"

const techItems = [
  "FIGMA",
  "PHOTOSHOP",
  "ILLUSTRATOR",
  "CLAUDE",
  "CHATGPT",
  "GEMINI",
  "HTML",
  "CSS",
  "JAVASCRIPT",
  "NOTION",
  "FLOW",
]

const concepts = [
  "RESEARCH",
  "INFORMATION ARCHITECTURE",
  "WIREFRAME",
  "PROTOTYPE",
  "DESIGN SYSTEM",
  "INTERACTION",
  "USABILITY",
  "HANDOFF",
]

function MarqueeRow({ items, direction = "left" }: { items: string[]; direction?: "left" | "right" }) {
  const duplicatedItems = [...items, ...items, ...items, ...items]

  return (
    <div className="relative overflow-hidden py-4">
      <motion.div
        className={`flex gap-8 ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}
        style={{ width: "fit-content" }}
      >
        {duplicatedItems.map((item, index) => (
          <span
            key={index}
            className="font-sans text-5xl md:text-7xl lg:text-8xl font-light tracking-tight whitespace-nowrap cursor-default text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] transition-all duration-300 hover:text-white hover:[-webkit-text-stroke:0px]"
          >
            {item}
            <span className="mx-8 text-white/20">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function TechMarquee() {
  return (
    <section className="relative py-24 overflow-hidden md:py-32">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="content-w px-8 md:px-12 mb-16"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">03 — TOOLKIT</p>
      </motion.div>

      {/* Marquee Rows */}
      <div className="space-y-4">
        <MarqueeRow items={techItems} direction="left" />
        <MarqueeRow items={concepts} direction="right" />
      </div>
    </section>
  )
}
