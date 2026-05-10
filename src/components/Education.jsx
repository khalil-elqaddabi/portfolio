import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const educationData = [
  {
    year: '2025 - Present',
    title: 'Full Stack Development',
    school: 'YouCode Youssoufia',
    description:
      'Currently studying modern full stack development with a strong focus on Laravel, React, APIs, databases, clean architecture, and real-world project building.',
    status: 'Ongoing',
  },

  {
    year: '2024 - 2025',
    title: 'Mathematics, Computer Science & Physics',
    school: 'Faculté des Sciences Semlalia - Marrakech',
    description:
      'Studied mathematics, computer science fundamentals, algorithms, logic, and physics while strengthening analytical and problem-solving skills.',
    status: 'Completed',
  },

  {
    year: '2023 - 2024',
    title: 'Baccalaureate in Physics Science',
    school: 'Tarik Ben Ziyad High School - Ait Ourir',
    description:
      'Graduated with a Physics Science Baccalaureate, building a strong foundation in mathematics, physics, and scientific reasoning.',
    status: 'Completed',
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-28 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-primary/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-secondary/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="flex justify-center items-center gap-3 mb-5">
            <div className="w-10 h-[2px] bg-gradient-to-r from-primary to-secondary" />

            <span className="uppercase tracking-[0.35em] text-xs text-primary">
              04 // EDUCATION
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Academic{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
              Journey
            </span>
          </h2>

          <p className="text-foreground/65 max-w-2xl mx-auto text-lg leading-relaxed">
            My educational background and continuous learning journey
            in technology, development, and problem-solving.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="
            absolute left-1/2 top-0
            -translate-x-1/2
            w-[2px] h-full
            bg-gradient-to-b from-primary via-secondary to-transparent
            hidden md:block
          " />

          <div className="flex flex-col gap-16">
            {educationData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{
                  opacity: 0,
                  x: idx % 2 === 0 ? -50 : 50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                }}
                className={`
                  relative flex flex-col md:flex-row items-center
                  ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}
                `}
              >
                {/* Empty Side */}
                <div className="hidden md:block md:w-1/2" />

                {/* Timeline Dot */}
                <div className="
                  absolute left-1/2 top-10
                  -translate-x-1/2
                  hidden md:flex
                  w-6 h-6 rounded-full
                  bg-gradient-to-r from-primary to-secondary
                  border-4 border-background
                  shadow-[0_0_25px_rgba(139,92,246,0.6)]
                  z-20
                " />

                {/* Card */}
                <motion.div
                  whileHover={{
                    y: -6,
                    scale: 1.01,
                  }}
                  className="
                    w-full md:w-[45%]
                    glass rounded-[2rem]
                    border border-white/10
                    p-8
                    shadow-2xl
                    relative overflow-hidden
                    group
                  "
                >
                  {/* Glow Hover */}
                  <div className="
                    absolute inset-0
                    bg-gradient-to-br from-primary/5 to-secondary/5
                    opacity-0 group-hover:opacity-100
                    transition-opacity duration-500
                  " />

                  {/* Top */}
                  <div className="relative z-10 flex items-center justify-between mb-6">
                    <div className="
                      flex items-center gap-3
                      text-primary text-sm uppercase tracking-[0.2em]
                    ">
                      <Calendar className="w-4 h-4" />
                      {item.year}
                    </div>

                    <div className={`
                      px-4 py-1 rounded-full text-xs font-medium
                      border
                      ${item.status === 'Ongoing'
                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                        : 'bg-primary/10 text-primary border-primary/20'}
                    `}>
                      {item.status}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="
                    w-16 h-16 rounded-2xl
                    bg-gradient-to-br from-primary/20 to-secondary/20
                    border border-white/10
                    flex items-center justify-center
                    mb-6
                  ">
                    <GraduationCap className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-semibold mb-3">
                      {item.title}
                    </h3>

                    <h4 className="text-primary mb-5 font-medium">
                      {item.school}
                    </h4>

                    <p className="text-foreground/65 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}