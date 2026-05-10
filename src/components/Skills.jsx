import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Globe,
  Server,
  GitBranch,
  Cpu,
} from 'lucide-react';

const skillGroups = [
  {
    title: 'Frontend',
    icon: <Globe className="w-7 h-7 text-primary" />,
    color: 'from-primary to-secondary',
    skills: [
      { name: 'React', level: 92 },
      { name: 'JavaScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    title: 'Backend',
    icon: <Server className="w-7 h-7 text-secondary" />,
    color: 'from-secondary to-primary',
    skills: [
      { name: 'Laravel', level: 93 },
      { name: 'PHP', level: 90 },
      { name: 'Node.js', level: 82 },
      { name: 'REST APIs', level: 88 },
    ],
  },
  {
    title: 'Database',
    icon: <Database className="w-7 h-7 text-primary" />,
    color: 'from-primary to-secondary',
    skills: [
      { name: 'MySQL', level: 90 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'MongoDB', level: 74 },
    ],
  },
  {
    title: 'Tools',
    icon: <Cpu className="w-7 h-7 text-secondary" />,
    color: 'from-secondary to-primary',
    skills: [
      { name: 'Git/GitHub', level: 92 },
      { name: 'Docker', level: 76 },
      { name: 'Linux', level: 80 },
      { name: 'Postman', level: 88 },
    ],
  },
];

const techBadges = [
  'React',
  'Laravel',
  'JavaScript',
  'PHP',
  'Tailwind',
  'MySQL',
  'Docker',
  'Git',
  'REST API',
  'Framer Motion',
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <div className="flex justify-center items-center gap-3 mb-5">
            <div className="w-10 h-[2px] bg-gradient-to-r from-primary to-secondary" />

            <span className="uppercase tracking-[0.35em] text-xs text-primary">
              03 // TECH ECOSYSTEM
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
              Stack
            </span>
          </h2>

          <p className="text-foreground/65 max-w-2xl mx-auto text-lg leading-relaxed">
            Tools and technologies I use to build modern,
            scalable, and high-performance web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{
                y: -6,
                scale: 1.01,
              }}
              className="
                relative overflow-hidden
                glass rounded-[2rem]
                border border-white/10
                p-8
                shadow-2xl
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

              {/* Header */}
              <div className="relative z-10 flex items-center gap-4 mb-8">
                <div className="
                  w-16 h-16 rounded-2xl
                  bg-white/5
                  border border-white/10
                  flex items-center justify-center
                ">
                  {group.icon}
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-primary mb-1">
                    Category
                  </div>

                  <h3 className="text-2xl font-semibold">
                    {group.title}
                  </h3>
                </div>
              </div>

              {/* Skills */}
              <div className="relative z-10 flex flex-col gap-6">
                {group.skills.map((skill, sIdx) => (
                  <SkillBar
                    key={sIdx}
                    skill={skill}
                    color={group.color}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Tech Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mt-20"
        >
          {techBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              animate={{
                y: [0, idx % 2 === 0 ? -6 : 6, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3 + idx * 0.2,
              }}
              whileHover={{
                y: -4,
                scale: 1.05,
              }}
              className="
                px-5 py-3 rounded-full
                glass border border-white/10
                text-sm font-medium
                text-foreground/70
                hover:text-primary
                hover:border-primary/30
                transition-all duration-300
                cursor-default
              "
            >
              {badge}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SkillBar({ skill, color }) {
  return (
    <div>
      {/* Labels */}
      <div className="flex justify-between items-center mb-3">
        <span className="font-medium">
          {skill.name}
        </span>

        <span className="text-sm text-primary font-mono">
          {skill.level}%
        </span>
      </div>

      {/* Bar */}
      <div className="
        relative w-full h-3
        rounded-full overflow-hidden
        bg-white/5 border border-white/5
      ">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            ease: 'easeOut',
          }}
          className={`
            relative h-full rounded-full
            bg-gradient-to-r ${color}
            shadow-[0_0_20px_rgba(139,92,246,0.45)]
          `}
        >
          {/* Glow Animation */}
          <div className="
            absolute inset-0
            bg-white/20
            animate-pulse
          " />

          {/* Scan Effect */}
          <motion.div
            animate={{
              x: ['-100%', '250%'],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: 'linear',
            }}
            className="
              absolute top-0 left-0
              w-20 h-full
              bg-white/30 blur-md
            "
          />
        </motion.div>
      </div>
    </div>
  );
}