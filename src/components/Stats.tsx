import React from 'react';
import { motion } from 'framer-motion';
import { Server, Activity, Clock, ShieldCheck } from 'lucide-react';

interface StatItem {
  id: number;
  value: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: 'cyan' | 'purple' | 'emerald';
}

export const Stats: React.FC = () => {
  const stats: StatItem[] = [
    {
      id: 1,
      value: '1,600+',
      label: 'Production Tables',
      description: 'Managed and migrated high-volume tables across enterprise lakehouse platforms.',
      icon: <Server className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
    },
    {
      id: 2,
      value: '70%',
      label: 'Onboarding Speedup',
      description: 'Reduction in data source onboarding time via self-service ingestion platform.',
      icon: <Activity className="w-5 h-5 text-purple-400" />,
      color: 'purple',
    },
    {
      id: 3,
      value: '38%',
      label: 'GCP Cost Savings',
      description: 'Optimization of cluster resources and storage operations across verticals.',
      icon: <Clock className="w-5 h-5 text-emerald-400" />,
      color: 'emerald',
    },
    {
      id: 4,
      value: '100%',
      label: 'Data Availability',
      description: 'Zero-downtime migration of massive Spark workloads and framework versions.',
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative py-12 border-y border-white/5 bg-slate-950/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={cardVariants}
              className={`glass-card p-6 rounded-xl flex flex-col items-start text-left group ${
                stat.color === 'cyan'
                  ? 'glass-card-hover'
                  : stat.color === 'purple'
                  ? 'glass-card-hover-purple'
                  : 'glass-card-hover-emerald'
              }`}
            >
              {/* Icon Container with glowing effect */}
              <div
                className={`p-2.5 rounded-lg mb-4 bg-slate-900 border transition-all duration-300 ${
                  stat.color === 'cyan'
                    ? 'border-cyan-500/20 group-hover:border-cyan-500/50 shadow-neon-cyan'
                    : stat.color === 'purple'
                    ? 'border-purple-500/20 group-hover:border-purple-500/50 shadow-neon-purple'
                    : 'border-emerald-500/20 group-hover:border-emerald-500/50 shadow-neon-emerald'
                }`}
              >
                {stat.icon}
              </div>

              {/* Stat Value */}
              <span
                className={`text-3xl font-extrabold tracking-tight mb-1 font-mono ${
                  stat.color === 'cyan'
                    ? 'text-cyan-400 text-glow-cyan'
                    : stat.color === 'purple'
                    ? 'text-purple-400 text-glow-purple'
                    : 'text-emerald-400 text-glow-emerald'
                }`}
              >
                {stat.value}
              </span>

              {/* Stat Label */}
              <h3 className="font-mono text-sm font-semibold text-slate-200 tracking-wider uppercase mb-1.5">
                {stat.label}
              </h3>

              {/* Stat Description */}
              <p className="text-xs text-slate-400 font-normal leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
