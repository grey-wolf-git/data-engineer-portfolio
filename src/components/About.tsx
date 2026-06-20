import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Workflow, BarChart3, Database } from 'lucide-react';

interface PrincipleItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: 'cyan' | 'purple' | 'emerald';
}

export const About: React.FC = () => {
  const principles: PrincipleItem[] = [
    {
      title: 'Scalability-First Design',
      description: 'Architecting horizontal, elastic compute clusters and storage layers that seamlessly scale to manage petabyte data surges without service disruption.',
      icon: <Database className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
    },
    {
      title: 'Fault-Tolerant Pipelines',
      description: 'Designing self-healing, idempotent ETL tasks using robust Airflow DAGs, dead-letter queues, automated retries, and comprehensive monitoring alerts.',
      icon: <Workflow className="w-5 h-5 text-purple-400" />,
      color: 'purple',
    },
    {
      title: 'Cost-Conscious Compute',
      description: 'Drastically cutting cloud warehouse and cluster expenses through smart data partitioning, Spark executor tuning, caching, and SQL query indexing.',
      icon: <BarChart3 className="w-5 h-5 text-emerald-400" />,
      color: 'emerald',
    },
    {
      title: 'Rigorous Data Quality',
      description: 'Implementing schema validation, semantic checks, and rigorous data lineage tracing at every landing stage to guarantee clean, trusted insights.',
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
    },
  ];

  // Animation variants
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full glow-radial-cyan -z-10 opacity-30 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start"
        >
          {/* Left Column: Narrative bio */}
          <motion.div variants={textVariants} className="lg:col-span-6 space-y-6 text-left">
            <div className="space-y-2">
              <span className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                01 // INTRODUCTION
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                The Scaffolding of Big Data
              </h2>
            </div>

            <p className="text-slate-300 text-base leading-relaxed font-normal">
              Many see data as a collection of reports and dashboards. I see it as a flowing, living ecosystem. As a Data Engineer, I build the high-throughput, fault-tolerant infrastructure that takes unstructured, chaotic event streams and turns them into reliable, clean business value.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed font-normal">
              My engineering journey took root at <strong className="text-slate-200">Jio</strong>, India's telecom giant, where I engineered event-driven PySpark pipelines and XML parsing frameworks for massive-scale network telemetry infrastructure during critical events like Mahakumbh 2025.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed font-normal">
              Currently, at <strong className="text-slate-200">NoBroker</strong>, I architect cloud-native data lakehouses on GCP. I lead zero-downtime migrations of thousands of production jobs, build intelligent Spark orchestrators on GKE, and develop self-service Java Spring Boot ingestion platforms that slashed onboarding times by 70%.
            </p>

            {/* Quick tech card / quote */}
            <div className="glass-card p-5 rounded-xl border border-white/5 bg-slate-900/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl" />
              <span className="font-mono text-xs text-cyan-400 font-bold block mb-1">
                ENGINEERING PHILOSOPHY
              </span>
              <p className="font-mono text-xs text-slate-300 leading-normal italic">
                "If data is the new oil, then the data engineer is the refinery architect. My goal is to build pipelines so robust, stable, and optimized that they are practically invisible to the organization."
              </p>
            </div>
          </motion.div>

          {/* Right Column: Key Principles */}
          <motion.div variants={cardVariants} className="lg:col-span-6 space-y-5">
            <h3 className="font-mono text-sm font-semibold text-slate-300 tracking-wider uppercase text-left mb-4 pl-1">
              Core Engineering Pillars
            </h3>

            <div className="space-y-4">
              {principles.map((pr, index) => (
                <div
                  key={index}
                  className={`glass-card p-5 rounded-xl flex gap-4 text-left items-start group ${
                    pr.color === 'cyan'
                      ? 'glass-card-hover'
                      : pr.color === 'purple'
                      ? 'glass-card-hover-purple'
                      : 'glass-card-hover-emerald'
                  }`}
                >
                  {/* Icon with colored circle backdrop */}
                  <div
                    className={`p-2.5 rounded-lg bg-slate-900 border transition-all duration-300 ${
                      pr.color === 'cyan'
                        ? 'border-cyan-500/20 group-hover:border-cyan-500/50 shadow-neon-cyan'
                        : pr.color === 'purple'
                        ? 'border-purple-500/20 group-hover:border-purple-500/50 shadow-neon-purple'
                        : 'border-emerald-500/20 group-hover:border-emerald-500/50 shadow-neon-emerald'
                    }`}
                  >
                    {pr.icon}
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-100 font-mono tracking-wide group-hover:text-cyan-400 transition-colors">
                      {pr.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-normal">
                      {pr.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
