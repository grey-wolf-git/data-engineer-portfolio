import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Cpu, ChevronRight, HardDrive, GitBranch, FileText } from 'lucide-react';

export const Hero: React.FC<{ onOpenResume?: () => void }> = ({ onOpenResume }) => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const codeCardVariants = {
    hidden: { opacity: 0, scale: 0.9, x: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.6 },
    },
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden data-grid-pattern"
    >
      {/* Visual spotlights / gradients behind content */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full glow-radial-cyan -z-10 opacity-60" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full glow-radial-purple -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-center lg:text-left">

          {/* Mobile Photo (Visible only on mobile/tablet) */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="block lg:hidden w-full max-w-[240px] mx-auto mb-4"
          >
            <div className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative aspect-[4/5]">
               <img
                src="/images/profile.png"
                alt="Abhinav Raj"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Main Info Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            {/* Status indicator tag */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full shadow-neon-emerald">
                STATUS: Orchestrating Scale at NoBroker
              </span>
            </motion.div>

            {/* Main Catchy Title */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
            >
              Abhinav Raj <br />
              <span className="text-gradient-cyan-blue text-glow-cyan">
                Data Engineer
              </span>
            </motion.h1>

            {/* Description / Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Specializing in high-throughput lakehouse architectures, intelligent Spark orchestration on GKE, and building self-service data ingestion platforms.
            </motion.p>

            {/* Highlights of career */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 py-2 text-sm font-mono border-l-0 lg:border-l-2 border-slate-800 lg:pl-4"
            >
              <div>
                <span className="text-cyan-400 font-bold">NoBroker:</span> Scaling 1,600+ tables & optimizing GKE resource costs.
              </div>
              <div className="hidden sm:block text-slate-700">|</div>
              <div>
                <span className="text-purple-400 font-bold">Jio:</span> Engineered real-time telemetry for Mahakumbh 2025.
              </div>
            </motion.div>

            {/* Interactive Tech Badge Bar */}
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2">
              {['Python', 'Java', 'Apache Spark', 'Apache Hudi', 'GKE', 'BigQuery', 'Airflow'].map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-slate-400 bg-white/5 border border-white/5 hover:border-slate-700/50 hover:text-slate-200 px-3 py-1.5 rounded-md transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Company Logos Section (New) */}
            <motion.div variants={itemVariants} className="pt-6 space-y-4">
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-[0.2em] block text-center lg:text-left">Validated Experience at:</span>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-10">
                {/* NoBroker Logo */}
                <motion.div
                  whileHover={{ scale: 1.15, filter: "brightness(1.1)" }}
                  className="group relative cursor-pointer"
                >
                  <div className="absolute -inset-3 bg-red-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img
                    src="/logos/nobroker.png"
                    alt="NoBroker"
                    className="h-10 sm:h-12 w-auto object-contain transition-all duration-500 drop-shadow-[0_0_8px_rgba(226,27,34,0.3)]"
                  />
                </motion.div>

                {/* Jio Logo */}
                <motion.div
                  whileHover={{ scale: 1.15, filter: "brightness(1.1)" }}
                  className="group relative cursor-pointer"
                >
                  <div className="absolute -inset-3 bg-blue-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img
                    src="/logos/jio.svg"
                    alt="Jio"
                    className="h-10 sm:h-12 w-auto object-contain transition-all duration-500 drop-shadow-[0_0_8px_rgba(0,93,179,0.3)]"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative flex items-center justify-center gap-2 font-mono text-sm px-6 py-3.5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 hover:border-cyan-500 text-cyan-400 hover:text-white rounded-lg transition-all duration-300 shadow-neon-cyan overflow-hidden w-full sm:w-auto"
              >
                {/* Background sliding glow */}
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <span>Explore Pipelines</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenResume}
                className="group flex items-center justify-center gap-2 font-mono text-sm px-6 py-3.5 bg-white text-slate-950 font-bold rounded-lg transition-all duration-300 hover:shadow-neon-cyan active:scale-95 w-full sm:w-auto"
              >
                <FileText className="w-4 h-4" />
                <span>Open Resume Hub</span>
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="group flex items-center justify-center gap-2 font-mono text-sm px-6 py-3.5 bg-slate-900 border border-white/5 hover:border-purple-500/50 text-slate-300 hover:text-purple-400 rounded-lg transition-all duration-300 hover:shadow-neon-purple w-full sm:w-auto"
              >
                <span>Initialize Handshake</span>
                <Cpu className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              </button>
            </motion.div>
          </motion.div>

          {/* Glowing Photo Column (Balanced Size) */}
          <motion.div
            variants={codeCardVariants}
            initial="hidden"
            animate="visible"
            className="hidden lg:block lg:col-span-5 lg:col-start-8 relative"
          >
            {/* Ambient decorative glowing frames */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-purple-500/5 to-transparent rounded-2xl blur-xl -z-10" />

            {/* Profile Photo Display (New Cyber Frame) */}
            <div className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative aspect-[4/5] group max-w-[340px] ml-auto">
              {/* Animated Glow Backdrop */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-500/50 rounded-tl-xl z-20" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500/50 rounded-br-xl z-20" />

              <img
                src="/images/profile.png"
                alt="Abhinav Raj"
                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 scale-[1.02] group-hover:scale-105"
              />

              {/* Overlay Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />

              {/* Status Tag on Image */}
              <div className="absolute bottom-4 left-4 z-20">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-white/10 backdrop-blur-md">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[10px] text-slate-300 uppercase tracking-widest">Architect.Live</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Animated Scroll Down Arrow */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer" onClick={() => scrollToSection('about')}>
          <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">Scroll to Ingest</span>
          <motion.div
            animate={{
              y: [0, 6, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ArrowDown className="w-4 h-4 text-cyan-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
