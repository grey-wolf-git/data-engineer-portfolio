import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, GitMerge, Database, Cloud } from 'lucide-react';
import { Skill } from '../types';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: 'cyan' | 'purple' | 'emerald';
  skills: Skill[];
}

export const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Languages',
      icon: <Terminal className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
      skills: [
        { name: 'Java (Spring Boot)', icon: 'Terminal', level: 90, category: 'languages' },
        { name: 'Python', icon: 'Terminal', level: 85, category: 'languages' },
        { name: 'SQL', icon: 'Terminal', level: 95, category: 'languages' },
        { name: 'C/C++', icon: 'Terminal', level: 75, category: 'languages' },
      ],
    },
    {
      title: 'Big Data & Processing',
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      color: 'purple',
      skills: [
        { name: 'Apache Spark', icon: 'Cpu', level: 92, category: 'processing' },
        { name: 'Apache Hudi', icon: 'Cpu', level: 90, category: 'processing' },
        { name: 'Trino / StarRocks', icon: 'Cpu', level: 85, category: 'processing' },
        { name: 'Kafka Connect / Debezium', icon: 'Cpu', level: 88, category: 'processing' },
      ],
    },
    {
      title: 'Cloud & Infrastructure',
      icon: <Cloud className="w-5 h-5 text-emerald-400" />,
      color: 'emerald',
      skills: [
        { name: 'GCP (BigQuery, GKE)', icon: 'Cloud', level: 90, category: 'cloud' },
        { name: 'Kubernetes', icon: 'Cloud', level: 88, category: 'cloud' },
        { name: 'Dataflow / PubSub', icon: 'Cloud', level: 85, category: 'cloud' },
        { name: 'Airflow Orchestration', icon: 'Cloud', level: 90, category: 'cloud' },
      ],
    },
    {
      title: 'Orchestration',
      icon: <GitMerge className="w-5 h-5 text-cyan-400" />,
      color: 'cyan',
      skills: [
        { name: 'Apache Airflow', icon: 'GitMerge', level: 92, category: 'orchestration' },
        { name: 'Prefect', icon: 'GitMerge', level: 75, category: 'orchestration' },
        { name: 'Cron Scheduling', icon: 'GitMerge', level: 90, category: 'orchestration' },
        { name: 'Workflow Automations', icon: 'GitMerge', level: 88, category: 'orchestration' },
      ],
    },
    {
      title: 'Databases & Warehouses',
      icon: <Database className="w-5 h-5 text-purple-400" />,
      color: 'purple',
      skills: [
        { name: 'PostgreSQL', icon: 'Database', level: 90, category: 'databases' },
        { name: 'Snowflake', icon: 'Database', level: 85, category: 'databases' },
        { name: 'Google BigQuery', icon: 'Database', level: 85, category: 'databases' },
        { name: 'MongoDB / NoSQL', icon: 'Database', level: 88, category: 'databases' },
      ],
    },
    {
      title: 'Cloud & Platform',
      icon: <Cloud className="w-5 h-5 text-emerald-400" />,
      color: 'emerald',
      skills: [
        { name: 'AWS (S3, EMR, Glue)', icon: 'Cloud', level: 88, category: 'cloud' },
        { name: 'Docker Containers', icon: 'Cloud', level: 85, category: 'cloud' },
        { name: 'Kubernetes (EKS)', icon: 'Cloud', level: 78, category: 'cloud' },
        { name: 'Terraform (IaC)', icon: 'Cloud', level: 80, category: 'cloud' },
      ],
    },
  ];

  // Animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="skills" className="relative py-24 bg-slate-950/20 data-grid-pattern">
      {/* Decorative glows */}
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] rounded-full glow-radial-purple -z-10 opacity-30" />
      <div className="absolute bottom-1/4 left-0 w-[350px] h-[300px] rounded-full glow-radial-cyan -z-10 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            02 // TECHNICAL STACK
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Tech Command Center
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto font-normal leading-relaxed">
            A comprehensive matrix of core technologies, languages, and distributed frameworks engineered to process, orchestrate, and store data at petabyte scale.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`glass-card p-6 rounded-2xl border border-white/10 flex flex-col items-start group ${
                category.color === 'cyan'
                  ? 'glass-card-hover'
                  : category.color === 'purple'
                  ? 'glass-card-hover-purple'
                  : 'glass-card-hover-emerald'
              }`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-2 rounded-lg bg-slate-900 border transition-all duration-300 ${
                    category.color === 'cyan'
                      ? 'border-cyan-500/20 group-hover:border-cyan-500/50 shadow-neon-cyan'
                      : category.color === 'purple'
                      ? 'border-purple-500/20 group-hover:border-purple-500/50 shadow-neon-purple'
                      : 'border-emerald-500/20 group-hover:border-emerald-500/50 shadow-neon-emerald'
                  }`}
                >
                  {category.icon}
                </div>
                <h3 className="font-mono text-base font-bold text-slate-100 tracking-wide uppercase">
                  {category.title}
                </h3>
              </div>

              {/* Skill Items List */}
              <div className="w-full space-y-4 text-left">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5 group/item">
                    {/* Skill Info */}
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300 group-hover/item:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span
                        className={`font-semibold ${
                          category.color === 'cyan'
                            ? 'text-cyan-400'
                            : category.color === 'purple'
                            ? 'text-purple-400'
                            : 'text-emerald-400'
                        }`}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    {/* Skill Level Bar Container */}
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5 relative">
                      {/* Interactive sliding progress line */}
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${
                          category.color === 'cyan'
                            ? 'from-cyan-500 to-blue-500 shadow-neon-cyan'
                            : category.color === 'purple'
                            ? 'from-purple-500 to-pink-500 shadow-neon-purple'
                            : 'from-emerald-500 to-teal-500 shadow-neon-emerald'
                        }`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
