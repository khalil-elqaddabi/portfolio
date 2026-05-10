import React from "react";
import { motion } from "framer-motion";
import { Code2, Zap, Heart, Globe, Server, Database } from "lucide-react";

import khalilImg from "../assets/khalil.jpg";

const cards = [
  {
    icon: <Code2 className="w-6 h-6 text-primary" />,
    title: "Clean Code",
    desc: "Maintainable, scalable, and elegant architecture built for long-term growth.",
  },
  {
    icon: <Zap className="w-6 h-6 text-secondary" />,
    title: "Performance",
    desc: "Optimized user experiences with fast-loading and highly responsive interfaces.",
  },
  {
    icon: <Heart className="w-6 h-6 text-pink-400" />,
    title: "User Experience",
    desc: "Crafting intuitive and modern interfaces users genuinely enjoy using.",
  },
];

const techCards = [
  {
    icon: <Globe className="w-7 h-7 text-primary" />,
    title: "Frontend",
    desc: "React, Tailwind CSS, Framer Motion",
  },
  {
    icon: <Server className="w-7 h-7 text-secondary" />,
    title: "Backend",
    desc: "Laravel, Node.js, REST APIs",
  },
  {
    icon: <Database className="w-7 h-7 text-primary" />,
    title: "Database",
    desc: "MySQL, PostgreSQL, MongoDB",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-10 h-[2px] bg-gradient-to-r from-primary to-secondary" />

          <span className="uppercase tracking-[0.35em] text-xs text-primary font-medium">
            02 // ABOUT ME
          </span>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            {/* Heading */}
            <div>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Crafting digital
              </h2>

              <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
                excellence
              </h2>
            </div>

            {/* Description */}
            <div className="space-y-5">
              <p className="text-lg text-foreground/70 leading-relaxed max-w-2xl">
                Passionate Full Stack Developer specialized in building modern
                web applications with Laravel, React, and scalable backend
                systems.
              </p>

              <p className="text-foreground/55 leading-relaxed">
                I focus on creating elegant digital experiences that combine
                performance, clean architecture, and intuitive interfaces to
                deliver products users truly enjoy.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 pt-4">
              {[
                ["01+", "Years Experience"],
                ["15+", "Projects Completed"],
                ["100%", "Dedication"],
              ].map(([number, label]) => (
                <div key={label}>
                  <h3 className="text-4xl font-bold text-primary">{number}</h3>

                  <p className="text-sm uppercase tracking-[0.2em] text-foreground/45 mt-2">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Feature Cards */}
            <div className="grid gap-4 pt-4">
              {cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{
                    y: -5,
                    scale: 1.01,
                  }}
                  className="
                    glass rounded-2xl
                    border border-white/10
                    p-6
                    transition-all duration-300
                    hover:border-primary/30
                    hover:shadow-[0_10px_40px_rgba(139,92,246,0.15)]
                  "
                >
                  <div className="flex items-start gap-5">
                    <div
                      className="
                      w-14 h-14 rounded-2xl
                      flex items-center justify-center
                      bg-gradient-to-br from-primary/20 to-secondary/20
                      border border-white/10
                      flex-shrink-0
                    "
                    >
                      {card.icon}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        {card.title}
                      </h3>

                      <p className="text-sm text-foreground/65 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-[120px] scale-110 opacity-70" />

            {/* Image Card */}

            {/* Floating Tech Cards */}
            <div
              className="
  relative
  flex flex-col gap-6
  w-full max-w-[500px]
  mx-auto
"
            >
              {techCards.map((card, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    y: [0, idx % 2 === 0 ? -8 : 8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4 + idx,
                  }}
                  className="
                    glass rounded-2xl
                    border border-white/10
                    p-5
                    w-full min-h-[140px]
                    backdrop-blur-xl
                    shadow-2xl
                  "
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="
                      w-12 h-12 rounded-xl
                      bg-white/5
                      flex items-center justify-center
                      border border-white/10
                    "
                    >
                      {card.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold mb-1">{card.title}</h4>

                      <p className="text-sm text-foreground/60">{card.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
