import Hero3D from './components/Hero3D';
import PerformanceStats from './components/PerformanceStats';
import Features from './components/Features';
import PricingMatrix from './components/PricingMatrix';

function App() {
  return (
    <>
      {/* Background Tech Grid & Atmosphere */}
      <div className="fixed inset-0 pointer-events-none -z-20 bg-nocturnal">
        {/* Faint structural grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F1F6F4_1px,transparent_1px),linear-gradient(to_bottom,#F1F6F4_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.03]"></div>
        {/* Ambient yellow glow behind the text area */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-forsythia/10 blur-[150px] rounded-full"></div>
      </div>

      <Hero3D />
      
      <main className="relative z-10 flex flex-col items-center justify-start min-h-screen pb-20 text-arctic overflow-hidden font-sans">
        
        {/* Left-Aligned Asymmetric Hero Section */}
        <div className="w-full max-w-7xl mx-auto mt-[22vh] mb-[15vh] px-6 md:px-12 z-20 relative">
          <div className="max-w-3xl flex flex-col items-start border-l border-forsythia/30 pl-8 relative">
            
            {/* Small accent box on the border line */}
            <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-nocturnal border border-forsythia"></div>

            <p className="mb-6 text-sm md:text-base text-forsythia font-mono uppercase tracking-[0.3em] font-bold">
              System Initialization v3.0
            </p>
            
            <h1 className="text-6xl md:text-[8rem] font-black text-arctic tracking-tighter drop-shadow-2xl leading-[0.85] font-mono mb-8">
              ARMORY<span className="text-forsythia">.</span><br/>
              <span className="text-forsythia">AI</span>
            </h1>
            
            <p className="text-lg md:text-xl text-arctic/80 font-mono uppercase tracking-widest max-w-xl leading-relaxed">
              Neural Operations Infrastructure. Scalable rendering and data pipelines for the modern quantitative web.
            </p>

            <button className="mt-12 bg-forsythia text-nocturnal font-bold font-mono uppercase tracking-widest text-sm px-8 py-4 hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(255,200,1,0.3)] hover:shadow-[0_0_40px_rgba(255,200,1,0.5)] flex items-center gap-3">
              <span className="w-2 h-2 bg-nocturnal rounded-full animate-pulse"></span>
              Deploy Core
            </button>
          </div>
        </div>

        <PerformanceStats />

        <div className="w-full max-w-7xl mx-auto flex flex-col items-center mt-32 space-y-32 px-6 md:px-12">
          <Features />
          <PricingMatrix />
        </div>
        
        <footer className="mt-32 w-full max-w-7xl mx-auto px-6 md:px-12 border-t border-arctic/10 pt-8 pb-12 flex justify-between items-center text-arctic/40 font-mono text-xs uppercase tracking-widest">
          <span>&copy; 2026 Systems Architecture</span>
          <span className="flex items-center gap-2">
            Status: <span className="text-forsythia">Optimal</span>
          </span>
        </footer>
        
      </main>
    </>
  );
}

export default App;