"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { PROJECTS } from "@/lib/site"

export function Works() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }
  }

  return (
    <section id="works" className="relative py-32 md:py-40 scroll-mt-16">
      <div className="content-w px-8 md:px-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 md:mb-24"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">02 — PROJECT</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">Project</h2>
      </motion.div>

      {/* Projects List */}
      <div ref={containerRef} onMouseMove={handleMouseMove} className="relative">
        {PROJECTS.map((project, index) => {
          const Row: React.ElementType = project.href ? "a" : "div"
          const linkProps = project.href
            ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
            : {}
          return (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative border-t border-white/10 py-8 md:py-12"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Row
              {...linkProps}
              data-cursor-hover
              className="group flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8"
            >
              {/* Year */}
              <span className="font-mono text-xs text-muted-foreground tracking-widest md:w-16">{project.year}</span>

              {/* Title + meta */}
              <motion.div
                className="flex-1"
                animate={{ x: hoveredIndex === index ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <h3 className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight group-hover:text-white/70 transition-colors duration-300">
                  {project.title}
                  {project.href && <span className="sr-only"> (새 창에서 열기)</span>}
                </h3>
                <p className="mt-3 font-mono text-[13px] tracking-wider text-muted-foreground">
                  {project.period}
                  {project.role ? ` · ${project.role}` : ""}
                </p>
              </motion.div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[12px] tracking-wider px-3 py-1 border border-white/20 rounded-full text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Row>

            {/* Inline thumbnail for touch / small screens (hover preview is desktop-only) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image || "/placeholder.svg"}
              alt={`${project.title} cover`}
              className="mt-6 w-full aspect-video object-cover rounded-lg md:hidden"
              loading="lazy"
            />
          </motion.div>
          )
        })}

        {/* Floating Image (desktop hover preview) */}
        <motion.div
          className="hidden md:block absolute top-0 left-0 pointer-events-none z-50 w-80 h-48 overflow-hidden rounded-lg"
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            opacity: hoveredIndex !== null ? 1 : 0,
            scale: hoveredIndex !== null ? 1 : 0.8,
          }}
          transition={{ duration: 0.2 }}
        >
          {hoveredIndex !== null && (
            <motion.img
              key={PROJECTS[hoveredIndex].slug}
              src={PROJECTS[hoveredIndex].image}
              alt={PROJECTS[hoveredIndex].title}
              className="w-full h-full object-cover"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
            />
          )}
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="border-t border-white/10" />
      </div>
    </section>
  )
}
