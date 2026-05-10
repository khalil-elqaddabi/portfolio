import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import khalilImg from "../assets/khalil.jpg";

export default function Hero() {
  const containerRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const move = (e) => {
      setMouse({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="min-h-screen relative flex items-center overflow-hidden pt-24"
    >
      {/* Dynamic Mouse Gradient */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{
          background: `radial-gradient(circle at ${mouse.x * 100}% ${mouse.y * 100}%, rgba(139,92,246,0.22), transparent 35%)`,
        }}
      />

      {/* Background Glow */}

      <div className="container mx-auto px-6 lg:px-12 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3 glass px-5 py-2 rounded-full border border-primary/20 w-fit">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm tracking-widest uppercase text-primary">
              Available for work
            </span>
          </div>

          {/* Heading */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Khalil
            </h1>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-[gradient_4s_linear_infinite]">
              El Qaddabi
            </h1>
          </div>

          {/* Subtitle */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-[2px] bg-gradient-to-r from-primary to-secondary" />
            <span className="uppercase tracking-[0.3em] text-sm text-foreground/60">
              Full Stack WEB Developer
            </span>
          </div>

          {/* Description */}
          <p className="text-lg text-foreground/70 max-w-xl leading-relaxed">
            I craft responsive websites where technologies meet creativity,
            building scalable web applications with React, Laravel, and modern
            technologies.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-2">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white flex items-center gap-2 shadow-[0_0_25px_rgba(139,92,246,0.4)]"
            >
              View Work
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 rounded-2xl glass border border-white/10"
            >
              Contact Me
            </motion.a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 mt-8">
            {[
              ["1+", "Years Experience"],
              ["15+", "Projects"],
              ["3+", "Tech Stacks"],
            ].map(([number, label]) => (
              <div key={label}>
                <h3 className="text-3xl font-bold text-primary">{number}</h3>
                <p className="text-sm uppercase tracking-wider text-foreground/50 mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-6 mt-8">
            <motion.a
              whileHover={{ y: -5 }}
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/60 hover:text-white transition-colors"
            >
              <FaGithub className="w-6 h-6" />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/60 hover:text-blue-400 transition-colors"
            >
              <FaLinkedin className="w-6 h-6" />
            </motion.a>

            <motion.a
              whileHover={{ y: -5 }}
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/60 hover:text-pink-400 transition-colors"
            >
              <FaInstagram className="w-6 h-6" />
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="
relative flex justify-center items-center
mt-10 lg:mt-0
order-[-1] lg:order-none
"
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-[120px] opacity-70 scale-110" />

          {/* Image Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative z-10 w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[430px] xl:max-w-[500px] aspect-[4/5] rounded-[2rem] overflow-hidden glass p-2 shadow-2xl group"
          >
            <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-black/20">
              <img
                src={khalilImg}
                alt="Khalil El Qaddabi"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.7)]" />

              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-secondary" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-secondary" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary" />
            </div>
          </motion.div>

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="
absolute right-[-90px] top-[18%]
hidden xl:flex
glass px-5 py-3 rounded-2xl
border border-white/10
shadow-[0_8px_40px_rgba(0,0,0,0.45)]
backdrop-blur-2xl
z-30
"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_15px_#22c55e]" />
              <span className="font-medium">Open to work</span>
            </div>
          </motion.div>

          {/* Floating Badge 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="
absolute left-[-110px] bottom-[18%]
hidden xl:flex
glass px-5 py-3 rounded-2xl
border border-white/10
shadow-[0_8px_40px_rgba(0,0,0,0.45)]
backdrop-blur-2xl
z-30
"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">🚀</span>
              <span className="font-medium">Creative Developer</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40"
      >
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
