import React from 'react';
import { Database, Terminal, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-slate-950 py-12 border-t border-white/5 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/5 pb-8 mb-8">
          {/* Brand Logo matching Navbar */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 shadow-neon-cyan">
              <Database className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="text-sm font-bold tracking-wider text-slate-100 flex items-center">
              <Terminal className="w-3.5 h-3.5 text-purple-400 mr-1" />
              DE<span className="text-cyan-400">.PIPE</span>
            </span>
          </div>

          {/* Quick legal/copyright */}
          <p className="text-xs text-slate-500 font-normal">
            &copy; {new Date().getFullYear()} DE.PIPE. All pipelines healthy. Co-designed with Claude.
          </p>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 border border-white/5 hover:border-cyan-500/20 hover:shadow-neon-cyan px-3.5 py-2 rounded-lg bg-slate-900/50 transition-all duration-300"
          >
            <span>Reset Head</span>
            <ArrowUp className="w-3.5 h-3.5 animate-pulse" />
          </button>
        </div>

        {/* Technical Telemetry Dashboard Footer (Cyber theme continuation) */}
        <div className="flex flex-wrap items-center justify-between gap-y-3 text-[10px] text-slate-600">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              NODE_ENV: production
            </span>
            <span>PING: 14ms (RTT)</span>
            <span>COMPRESSION: brotli (9/9)</span>
            <span>API_GATEWAY: active</span>
          </div>
          <div className="flex items-center gap-2">
            <span>METADATA_VERSION: 1.2.4</span>
            <span>|</span>
            <span>PAGE_LOAD_SLA: 99.98%</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
