export default function PerformanceStats() {
  return (
    <section className="w-full max-w-6xl mx-auto mt-32 relative z-10 px-6">
      {/* Subtle Glowing Orb for background depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-forsythia/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-16">
        <div className="uppercase tracking-[0.2em] text-forsythia text-xs font-mono flex items-center gap-3 mb-6 md:mb-0">
          <span className="w-4 h-4 bg-forsythia/20 border border-forsythia inline-flex items-center justify-center">
            <span className="w-1 h-1 bg-forsythia"></span>
          </span>
          STATISTICS
        </div>
        
        <div className="max-w-md">
          <p className="text-arctic text-xl font-light leading-relaxed">
            Quantifiable impact across every deployment. We measure success by the speed and scale of your neural ops.
          </p>
          <button className="mt-8 flex items-center gap-4 bg-nocturnal hover:bg-[#0d3b46] text-arctic px-6 py-3 border border-arctic/20 hover:border-forsythia/50 transition-all duration-300 font-mono text-sm tracking-widest uppercase shadow-lg">
            <span className="bg-forsythia text-nocturnal font-bold px-2 py-1 flex items-center justify-center">
              &gt;&gt;
            </span>
            View Report
          </button>
        </div>
      </div>

      {/* The Grid / Bento Box Data Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-arctic/10">
        
        {/* Metric 1 */}
        <div className="p-10 border-b md:border-b-0 border-r-0 md:border-r border-arctic/10 relative group">
          {/* Hover Corner Accents */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-forsythia opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <h3 className="text-6xl md:text-7xl font-light text-forsythia mb-4 font-mono tracking-tighter">12ms</h3>
          <p className="text-arctic/50 font-mono text-xs uppercase tracking-[0.1em] leading-relaxed max-w-[200px]">
            Average latency for real-time inference.
          </p>
        </div>

        {/* Metric 2 */}
        <div className="p-10 border-b md:border-b-0 border-r-0 md:border-r border-arctic/10 relative group">
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-forsythia opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <h3 className="text-6xl md:text-7xl font-light text-forsythia mb-4 font-mono tracking-tighter">10x</h3>
          <p className="text-arctic/50 font-mono text-xs uppercase tracking-[0.1em] leading-relaxed max-w-[200px]">
            Increase in manual task processing speed.
          </p>
        </div>

        {/* Metric 3 */}
        <div className="p-10 relative group">
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-forsythia opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <h3 className="text-6xl md:text-7xl font-light text-forsythia mb-4 font-mono tracking-tighter">99%</h3>
          <p className="text-arctic/50 font-mono text-xs uppercase tracking-[0.1em] leading-relaxed max-w-[200px]">
            Uptime for critical agent infrastructure.
          </p>
        </div>

      </div>
    </section>
  );
}