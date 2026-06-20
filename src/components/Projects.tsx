import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Cpu, GitFork, BarChart3, Radio, Server, Workflow } from 'lucide-react';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'streaming' | 'orchestration' | 'cloud' | 'analytics'>('all');

  const projects: Project[] = [
    {
      id: 'proj1',
      title: 'Triggerman: Intelligent Spark Orchestrator',
      category: 'orchestration',
      description: 'A Java-based intelligent job scheduler using Quartz to monitor and optimize Spark applications via Spark Operator on Kubernetes.',
      tech: ['Java', 'Quartz', 'GKE', 'Spark Operator', 'Kubernetes'],
      metrics: [
        { label: 'GCP Cost Savings', value: '38%' },
        { label: 'Health Checks', value: 'Every 15m' },
        { label: 'Logic', value: 'Lag-Aware' },
      ],
      architecture: 'Spark Tables ──> Quartz Scheduler ──> Lag Analysis ──> Dynamic Resource Scaling ──> GKE Pods',
      github: '#',
    },
    {
      id: 'proj2',
      title: 'Self-Service Data Ingestion Platform',
      category: 'streaming',
      description: 'Architected a platform enabling teams to onboard MySQL, MongoDB, and Elasticsearch sources to Metabase analytics using a custom metadata-driven framework.',
      tech: ['Java', 'Spring Boot', 'Metabase', 'MySQL', 'MongoDB'],
      metrics: [
        { label: 'Onboarding Time', value: '-70%' },
        { label: 'Source Types', value: 'Multiple' },
        { label: 'Config Type', value: 'Declarative' },
      ],
      architecture: 'Source DBs ──> Metadata Parser ──> Spring Boot Core ──> Automated Onboarding ──> Metabase Analytics',
      github: '#',
    },
    {
      id: 'proj3',
      title: 'Enterprise Hudi Migration Framework',
      category: 'cloud',
      description: 'Led zero-downtime migration of 1,600+ production jobs, enhancing the Hudi core framework for high-volume ingestion workloads and throughput.',
      tech: ['Apache Hudi', 'Apache Spark', 'GKE', 'HDFS', 'Hive'],
      metrics: [
        { label: 'Jobs Migrated', value: '1,600+' },
        { label: 'Pipeline Uptime', value: '100%' },
        { label: 'Latency', value: 'Reduced' },
      ],
      architecture: 'Hudi v0.13 ──> Enhancement Layer ──> Migration Script ──> Hudi v1.0.2 ──> Spark Cluster',
      github: '#',
    },
    {
      id: 'proj4',
      title: 'Real-time Network Monitoring System',
      category: 'analytics',
      description: 'Built an event-driven network monitoring platform for massive-scale event infrastructure using Airflow and PySpark XML parsing.',
      tech: ['PySpark', 'Apache Airflow', 'Hive', 'XML Parsing', 'Python'],
      metrics: [
        { label: 'Batch Interval', value: '15 Minutes' },
        { label: 'Signal Quality', value: 'Categorized' },
        { label: 'Response', value: 'Rapid Outage' },
      ],
      architecture: 'Sensor Data ──> XML Parsing Framework ──> PySpark Transformations ──> Signal Classification ──> Hive Tables',
      github: '#',
    },
  ];

  // Filters mapping
  const filterTabs = [
    { id: 'all', label: 'All Projects', icon: <Server className="w-3.5 h-3.5" /> },
    { id: 'streaming', label: 'Streaming', icon: <Radio className="w-3.5 h-3.5" /> },
    { id: 'orchestration', label: 'Orchestration', icon: <Workflow className="w-3.5 h-3.5" /> },
    { id: 'cloud', label: 'Cloud Lakehouse', icon: <Cpu className="w-3.5 h-3.5" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-3.5 h-3.5" /> },
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-24 bg-slate-950/40 border-y border-white/5 data-grid-pattern">
      {/* Decorative glows */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full glow-radial-cyan -z-10 opacity-30" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full glow-radial-purple -z-10 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            04 // SYSTEM SHOWCASE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Data Engineering Blueprints
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto font-normal leading-relaxed">
            A portfolio of production architectures designed to capture, coordinate, and transform raw events into optimized, reliable analytical stores.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 font-mono text-xs">
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg border transition-all duration-300 ${
                filter === tab.id
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow-neon-cyan'
                  : 'bg-slate-900/40 border-white/5 text-slate-400 hover:text-slate-200 hover:border-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid with AnimatePresence for smooth filtering */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl border border-white/10 overflow-hidden flex flex-col items-start text-left group hover:border-cyan-500/30 hover:shadow-neon-cyan"
              >
                {/* Card Header (Title & Category) */}
                <div className="p-6 pb-4 w-full space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-cyan-400 uppercase bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full shadow-neon-emerald">
                      [Category: {project.category}]
                    </span>
                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          className="p-1.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-slate-700 hover:shadow-neon-cyan transition-all duration-300"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="text-xl font-extrabold text-white font-sans group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {project.description}
                  </p>
                </div>

                {/* Architecture Schematic Bar (Flow diagram representation) */}
                {project.architecture && (
                  <div className="w-full px-6 py-2 bg-slate-950/80 border-y border-white/5">
                    <div className="flex flex-col gap-1 text-left font-mono">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest flex items-center">
                        <GitFork className="w-3.5 h-3.5 text-purple-400 mr-1" />
                        System Architecture Flow
                      </span>
                      <div className="text-[10px] text-slate-300 overflow-x-auto whitespace-nowrap py-1 custom-scroll">
                        {project.architecture}
                      </div>
                    </div>
                  </div>
                )}

                {/* Core Metrics Grid */}
                <div className="p-6 py-4 w-full border-b border-white/5">
                  <div className="grid grid-cols-3 gap-4">
                    {project.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="space-y-0.5 text-left font-mono">
                        <span className="text-[10px] text-slate-500 block">
                          {metric.label}
                        </span>
                        <span className="text-sm font-bold text-emerald-400 text-glow-emerald block">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badges & CTA Footer */}
                <div className="p-6 py-4 w-full flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map(tech => (
                      <span
                        key={tech}
                        className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-slate-900 border border-white/5 text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
export default Projects;
