import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Linkedin, Github, Send, Terminal, CheckCircle, ShieldAlert } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'hiring',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [logLines, setLogLines] = useState<string[]>([]);

  const topics = [
    { value: 'hiring', label: 'Full-time / Recruitment' },
    { value: 'consulting', label: 'Data Architecture Consulting' },
    { value: 'oss', label: 'Collaboration / Projects' },
    { value: 'hi', label: 'Professional Networking' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setLogLines(['>> INITIALIZING_PAYLOAD_HANDSHAKE...']);

    try {
      // Small delays for a polished "tech" feel without being slow
      await new Promise(r => setTimeout(r, 400));
      setLogLines(prev => [...prev, '>> SECURE_CONNECTION_ESTABLISHED.']);
      await new Promise(r => setTimeout(r, 300));
      setLogLines(prev => [...prev, '>> TRANSMITTING_DATA_STREAM...']);

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setLogLines(prev => [...prev, '>> 200_OK: DATA_COMMITTED_TO_DISK.']);
        await new Promise(r => setTimeout(r, 400));
        setSubmitStatus('success');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error("Transmission failed:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full glow-radial-cyan -z-10 opacity-30 -translate-y-1/2" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full glow-radial-purple -z-10 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Context Panel */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold tracking-[0.3em] text-cyan-500 uppercase">
                // GET_IN_TOUCH
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Let's Architect <br />
                <span className="text-gradient-cyan-blue">The Future</span>
              </h2>
            </div>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-md font-normal">
              Interested in high-throughput pipelines, cloud migration, or intelligent orchestration? I'm currently open to new challenges and collaborative data projects.
            </p>

            <div className="space-y-5 pt-4">
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-slate-900 border border-white/10 group-hover:border-cyan-500/50 transition-all duration-300 shadow-lg">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Email Channel</span>
                  <a href="mailto:abhinavraj.scoe.eandtc@gmail.com" className="text-slate-200 hover:text-cyan-400 font-medium transition-colors">
                    abhinavraj.scoe.eandtc@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded-xl bg-slate-900 border border-white/10 group-hover:border-purple-500/50 transition-all duration-300 shadow-lg">
                  <MapPin className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Base Operations</span>
                  <span className="text-slate-200 font-medium">Bengaluru / Mumbai, India</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-6">
              <a href="https://linkedin.com/in/abhinavraj-de" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-400 hover:text-white transition-all shadow-xl">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com/abhinav-raj-2023" target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-500/40 text-slate-400 hover:text-white transition-all shadow-xl">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7 w-full relative">
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                /* Success Card: Clean & Professional */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-8 sm:p-12 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 text-center shadow-neon-emerald"
                >
                  <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Transmission Confirmed</h3>
                  <p className="text-slate-400 mb-8 max-w-sm mx-auto">
                    Your message has been ingested and committed to the database. I will analyze the payload and respond within 24 hours.
                  </p>
                  <div className="bg-slate-950/80 p-4 rounded-xl border border-white/5 font-mono text-[10px] text-slate-500 text-left mb-8 max-w-xs mx-auto">
                    <div className="flex justify-between mb-1">
                      <span>PACKET_ID:</span>
                      <span className="text-emerald-500">#{Math.floor(Math.random()*89999+10000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SLA_STATUS:</span>
                      <span className="text-emerald-500">200_OK_HEALTHY</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className="px-8 py-3 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-white font-bold text-sm transition-all"
                  >
                    Open New Stream
                  </button>
                </motion.div>
              ) : (
                /* The Form: Clean, Fast, High-end */
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass-card p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
                >
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex justify-between">
                          <span>Full Name</span>
                          <span className="opacity-40 font-normal">[source_identity]</span>
                        </label>
                        <input
                          type="text" id="name" name="name" required
                          value={formData.name} onChange={handleInputChange}
                          className="w-full bg-slate-950/50 border border-white/5 hover:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 text-white px-5 py-4 rounded-2xl outline-none transition-all placeholder:text-slate-700"
                          placeholder="Your professional name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex justify-between">
                          <span>Email Address</span>
                          <span className="opacity-40 font-normal">[reply_path]</span>
                        </label>
                        <input
                          type="email" id="email" name="email" required
                          value={formData.email} onChange={handleInputChange}
                          className="w-full bg-slate-950/50 border border-white/5 hover:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 text-white px-5 py-4 rounded-2xl outline-none transition-all placeholder:text-slate-700"
                          placeholder="active_mailbox@domain.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="topic" className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
                        Select Stream Topic
                      </label>
                      <select
                        id="topic" name="topic"
                        value={formData.topic} onChange={handleInputChange}
                        className="w-full bg-slate-950/50 border border-white/5 hover:border-white/10 focus:border-cyan-500/50 text-white px-5 py-4 rounded-2xl outline-none transition-all appearance-none cursor-pointer"
                      >
                        {topics.map(t => (
                          <option key={t.value} value={t.value} className="bg-slate-950 py-4">{t.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 flex justify-between">
                        <span>Message Payload</span>
                        <span className="opacity-40 font-normal">[body]</span>
                      </label>
                      <textarea
                        id="message" name="message" required rows={4}
                        value={formData.message} onChange={handleInputChange}
                        className="w-full bg-slate-950/50 border border-white/5 hover:border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 text-white px-5 py-4 rounded-2xl outline-none transition-all placeholder:text-slate-700 resize-none"
                        placeholder="How can I help you today?"
                      />
                    </div>

                    <button
                      type="submit" disabled={isSubmitting}
                      className="w-full group flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-sm uppercase tracking-widest py-5 rounded-2xl transition-all shadow-neon-cyan active:scale-[0.98] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Terminal className="w-5 h-5 animate-pulse" />
                          <span>Streaming Data...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          <span>Transmit Payload</span>
                        </>
                      )}
                    </button>

                    {/* Minimal log stream footer during submission */}
                    {isSubmitting && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-2 font-mono text-[10px] text-cyan-500/60 space-y-1 text-center">
                        {logLines.map((line, i) => <div key={i}>{line}</div>)}
                      </motion.div>
                    )}
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
