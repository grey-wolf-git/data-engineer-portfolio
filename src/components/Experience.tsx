import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import { Experience } from '../types';

export const ExperienceComponent: React.FC = () => {
  const experiences: (Experience & { logo: string })[] = [
    {
      role: 'Data Engineer',
      company: 'NoBroker Technologies Solutions',
      period: 'Feb 2025 - Present',
      color: 'purple',
      logo: '/logos/nobroker.png',
      description: [
        'Architected a self-service data ingestion platform using Java Spring Boot, reducing source onboarding time by 70% for MySQL, MongoDB, and Elasticsearch sources.',
        'Led zero-downtime migration of 1,600+ production Spark jobs from Apache Hudi v0.13 to v1.0.2 on GKE, maintaining 100% pipeline availability.',
        'Engineered "Triggerman," an intelligent Spark orchestration system using Java and Quartz, implementing lag-aware prioritization and auto-scaling logic.',
        'Optimized GCP operational costs by 32-38% through intelligent resource management and minimized GCS bucket operations across business verticals.',
        'Actively contributing to the Apache Hudi open-source community, identifying and patching critical framework stability bugs.'
      ],
      skills: ['Java (Spring Boot)', 'Apache Spark', 'Apache Hudi', 'GKE', 'StarRocks', 'BigQuery', 'Quartz'],
    },
    {
      role: 'Data Engineer',
      company: 'Jio Platforms Limited',
      period: 'Dec 2023 - Feb 2025',
      color: 'cyan',
      logo: '/logos/jio.svg',
      description: [
        'Built an event-driven network monitoring platform for Mahakumbh Mela 2025, orchestrating PySpark applications via Airflow to process data every 15 minutes.',
        'Developed a robust XML parsing framework handling multi-level nested structures to extract and transform signal strength metrics into analytics-ready DataFrames.',
        'Designed an intelligent classification system for sensor readings to categorize signal quality and segregate weak-signal customers for targeted optimizations.',
        'Facilitated rapid outage response by providing real-time visibility into network health and customer impact during critical infrastructure operations.'
      ],
      skills: ['Apache Spark', 'PySpark', 'Apache Airflow', 'Hive', 'Python', 'XML Parsing'],
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      {/* Decorative gradient blur in background */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] rounded-full glow-radial-purple -z-10 opacity-30" />
      <div className="absolute bottom-1/3 left-0 w-[450px] h-[450px] rounded-full glow-radial-cyan -z-10 opacity-30" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            03 // PROFESSIONAL TIMELINE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Proven Scale Record
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto font-normal leading-relaxed">
            A chronological timeline of building, scaling, and optimizing production-grade data pipelines at two of India’s largest consumer tech platforms.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Main vertical timeline line (Left-aligned for responsiveness) */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500 to-transparent transform -translate-x-1/2" />

          {/* Experience list container */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-12"
          >
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline node dot */}
                  <div className="absolute left-4 sm:left-1/2 top-1.5 transform -translate-x-1/2 z-10">
                    <span className="relative flex h-6 w-6">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-35 ${
                          exp.color === 'cyan' ? 'bg-cyan-400' : 'bg-purple-400'
                        }`}
                      ></span>
                      <span
                        className={`relative inline-flex rounded-full h-6 w-6 border-2 border-slate-950 items-center justify-center shadow-lg ${
                          exp.color === 'cyan' ? 'bg-cyan-500' : 'bg-purple-500'
                        }`}
                      >
                        <Briefcase className="w-2.5 h-2.5 text-slate-950" />
                      </span>
                    </span>
                  </div>

                  {/* Experience Card wrapper (controls padding and width for left/right alignment) */}
                  <div className="w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0">
                    <motion.div
                      variants={cardVariants}
                      className={`glass-card p-6 rounded-2xl text-left border relative group ${
                        exp.color === 'cyan' ? 'glass-card-hover' : 'glass-card-hover-purple'
                      }`}
                    >
                      {/* Floating Company Logo (New) */}
                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-4 -right-4 p-3 rounded-2xl bg-slate-900 border border-white/10 shadow-2xl z-20 group-hover:border-cyan-500/50 transition-colors duration-500"
                      >
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          className="h-10 w-auto object-contain transition-all duration-700 drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]"
                        />
                      </motion.div>

                      {/* Company Highlight Corner Tag */}
                      <span
                        className="absolute top-0 left-0 transform -translate-y-1/2 font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border shadow-md bg-slate-900 border-white/10 text-slate-400"
                      >
                        {exp.company}
                      </span>

                      {/* Header info */}
                      <div className="space-y-1.5 mb-4 pr-16">
                        <h3 className="text-lg font-bold text-white tracking-wide font-sans group-hover:text-cyan-400 transition-colors">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-400">
                          <span className="flex items-center gap-1.5 text-slate-300">
                            <Award className={`w-3.5 h-3.5 ${exp.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'}`} />
                            {exp.company}
                          </span>
                          <span className="flex items-center gap-1.5 whitespace-nowrap">
                            <Calendar className="w-3.5 h-3.5" />
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      {/* Accomplishments Bullets */}
                      <ul className="space-y-3 mb-6 pl-2">
                        {exp.description.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="text-xs text-slate-300 leading-relaxed list-none relative pl-4 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-slate-700 hover:before:bg-cyan-400 before:transition-colors"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      {/* Skills Tags for the specific role */}
                      <div className="flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`font-mono text-[10px] px-2.5 py-1 rounded-md bg-slate-900 border ${
                              exp.color === 'cyan'
                                ? 'border-cyan-500/10 text-cyan-300 group-hover:border-cyan-500/30'
                                : 'border-purple-500/10 text-purple-300 group-hover:border-purple-500/30'
                            } transition-all duration-300`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default ExperienceComponent;
