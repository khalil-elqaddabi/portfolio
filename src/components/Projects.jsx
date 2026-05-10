import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { ArrowUpRight } from 'lucide-react';

/* PROJECT IMAGES */
import easycolocImg from '../assets/projects/easycoloc.png';
import withyouImg from '../assets/projects/withyou.png';
import workspaceImg from '../assets/projects/workspace.png';
import struocvImg from '../assets/projects/struocv.png';
import sasImg from '../assets/projects/sas.png';

const projects = [
  {
    id: '01',
    title: 'EasyColoc',

    description:
      'A modern roommate and apartment management platform designed to simplify shared living experiences with elegant UI, authentication, and collaborative features.',

    tech: ['Laravel', 'React', 'MySQL', 'Tailwind'],

    color: '#2D5BFF',

    img: easycolocImg,

    github:
      'https://github.com/khalil-elqaddabi/easyColoc.git',

    label: 'COLLAB_PLATFORM',
  },

  {
    id: '02',
    title: 'WithYou',

    description:
      'A modern communication and social interaction platform focused on smooth user experience and responsive interface design.',

    tech: ['Laravel', 'JavaScript', 'Bootstrap', 'MySQL'],

    color: '#9D50FF',

    img: withyouImg,

    github:
      'https://github.com/khalil-elqaddabi/WithYou.git',

    label: 'SOCIAL_SYSTEM',
  },

  {
    id: '03',
    title: 'Workspace Staff Manager',

    description:
      'Professional workspace and staff management system with roles, permissions, administrative dashboards, and scalable architecture.',

    tech: ['Laravel', 'React', 'REST API', 'MySQL'],

    color: '#00C2FF',

    img: workspaceImg,

    github:
      'https://github.com/khalil-elqaddabi/Workspace-Staff-Manager.git',

    label: 'WORKSPACE_CORE',
  },

  {
    id: '04',
    title: 'StruoCV',

    description:
      'Dynamic CV and resume builder allowing users to create elegant resumes with customizable templates and export functionality.',

    tech: ['React', 'Tailwind', 'Node.js'],

    color: '#FF6B6B',

    img: struocvImg,

    github:
      'https://github.com/khalil-elqaddabi/StruoCV.git',

    label: 'CV_BUILDER',
  },

  {
    id: '05',
    title: 'Projet Fin SAS',

    description:
      'A complete full stack academic project combining backend architecture, responsive frontend design, and scalable system development.',

    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],

    color: '#00D4AA',

    img: sasImg,

    github:
      'https://github.com/khalil-elqaddabi/Projet-Fin-SAS.git',

    label: 'FINAL_PROJECT',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-28 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[140px] rounded-full pointer-events-none" />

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
              05 // PROJECT CORE
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
              Work
            </span>
          </h2>

          <p className="text-foreground/65 max-w-2xl mx-auto text-lg leading-relaxed">
            Projects showcasing my approach to development,
            architecture, user experience, and scalable systems.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
          {projects.map((project, idx) => (
            <ProjectCard
              key={idx}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
        relative overflow-hidden
        glass rounded-[2rem]
        border border-white/10
        shadow-2xl
        group
      "
    >
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] items-stretch">
        {/* IMAGE SIDE */}
        <div className="relative overflow-hidden h-[260px] lg:h-[320px]">
          <img
            src={project.img}
            alt={project.title}
            className="
              w-full h-full object-cover
              transition-transform duration-700
              group-hover:scale-105
            "
          />

          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${project.color}55, rgba(0,0,0,0.55))`,
            }}
          />

          {/* Label */}
          <div
            className="
              absolute top-5 left-5
              px-4 py-2 rounded-full
              backdrop-blur-xl
              border border-white/10
              text-xs tracking-[0.25em]
              font-mono
            "
            style={{
              color: project.color,
              background: 'rgba(0,0,0,0.45)',
            }}
          >
            {project.label}
          </div>

          {/* Big Number */}
          <div
            className="absolute bottom-5 right-5 text-7xl font-black opacity-10"
            style={{
              color: project.color,
            }}
          >
            {project.id}
          </div>
        </div>

        {/* CONTENT SIDE */}
        <div className="p-6 lg:p-7 flex flex-col justify-center">
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold mb-5">
              {project.title}
            </h3>

            <p className="text-foreground/65 leading-relaxed text-base mb-5">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, idx) => (
                <span
                  key={idx}
                  className="
                    px-4 py-2 rounded-full
                    text-sm font-medium
                    border border-white/10
                    bg-white/5
                    backdrop-blur-xl
                  "
                  style={{
                    color: project.color,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4 mt-10">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
                group/button
                px-6 py-3 rounded-full
                border border-white/10
                bg-white/5
                hover:bg-white/10
                transition-all duration-300
                flex items-center gap-3
              "
            >
              <FaGithub className="w-5 h-5" />

              <span className="font-medium">
                View Project
              </span>

              <ArrowUpRight className="
                w-4 h-4
                transition-transform duration-300
                group-hover/button:translate-x-1
                group-hover/button:-translate-y-1
              " />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}