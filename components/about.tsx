"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { TIMELINE, SKILL_GROUPS } from "@/lib/site"

const statements = [
  "Where do users hesitate?",
  "사용자가 왜 멈칫하는지부터.",
  "Design that survives in code.",
  "기획과 개발 사이의 다리.",
  "Clarity in every interaction.",
]

export function About() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-60%"])
  const smoothX = useSpring(x, { stiffness: 100, damping: 30 })

  return (
    <section id="about" ref={containerRef} className="relative py-32 overflow-hidden md:py-40 scroll-mt-16">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="content-w px-8 md:px-12 mb-16 md:mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">01 — ABOUT</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">How I think</h2>
      </motion.div>

      {/* Horizontal Scroll Statements */}
      <div className="relative flex items-center overflow-hidden py-4">
        <motion.div style={{ x: smoothX }} className="flex gap-16 md:gap-24 px-8 md:px-12 whitespace-nowrap">
          {statements.map((statement, index) => (
            <p
              key={statement}
              className="text-4xl md:text-6xl lg:text-7xl font-sans font-light tracking-tight text-white/90"
              style={{
                WebkitTextStroke: index % 2 === 0 ? "none" : "1px rgba(255,255,255,0.3)",
                color: index % 2 === 0 ? "inherit" : "transparent",
              }}
            >
              {statement}
            </p>
          ))}
        </motion.div>
      </div>

      {/* Decorative Line */}
      <div className="content-w px-8 md:px-12 my-16 md:my-24">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent origin-left"
        />
      </div>

      {/* Bio / Timeline / Skills */}
      <div className="content-w px-8 md:px-12 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24">
        <div>
          <p className="mb-4 max-w-[48ch] text-base leading-relaxed md:text-lg text-foreground/80 break-keep">
            보기 좋은 화면을 넘어, 사용자의 다음 행동까지 고민하는 UI/UX 디자이너입니다.
          </p>
          <p className="mb-4 max-w-[48ch] text-base leading-relaxed md:text-lg text-foreground/80 break-keep">
            다양한 브랜드의 웹사이트와 랜딩페이지를 디자인하며 정보를 쉽게 이해하고 자연스럽게 행동할 수 있는
            흐름을 만들어왔습니다.
          </p>
          <p className="mb-12 max-w-[48ch] text-base leading-relaxed md:text-lg text-foreground/80 break-keep">
            작은 불편도 그냥 지나치지 않고, 더 나은 사용자 경험으로 바꾸는 디자인을 고민합니다.
          </p>

          <ul className="border-t border-white/10">
            {TIMELINE.map((item) => (
              <li
                key={item.org}
                className="flex items-center justify-between py-4 border-b border-white/10 text-sm md:text-base"
              >
                <span>{item.org}</span>
                <span className="font-mono text-xs tracking-wider text-muted-foreground">{item.period}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground">
                {group.category}
              </h3>
              <p className="font-sans text-2xl md:text-3xl font-light">{group.skills.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
