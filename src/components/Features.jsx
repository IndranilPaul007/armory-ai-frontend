import { useState } from 'react';

const coreFeatures = [
  {
    id: 0,
    title: "Advanced Engine",
    description: "Procedural logic powered by custom WebGL shaders, rendering dynamic environments with zero latency.",
    icon: "⚡",
    colSpan: "md:col-span-2", 
  },
  {
    id: 1,
    title: "Data Pipeline",
    description: "High-performance analytics deeply integrated into the React VDOM ecosystem.",
    icon: "📊",
    colSpan: "md:col-span-1",
  },
  {
    id: 2,
    title: "Neural Node",
    description: "Automated scaling based on quantitative traffic analysis and user behavior metrics.",
    icon: "🧠",
    colSpan: "md:col-span-3",
  }
];

export default function Features() {
  // Context Lock State: Persists seamlessly between mobile accordion and desktop bento grid
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full max-w-7xl mx-auto px-6 relative z-10 font-sans">
      
      <div className="mb-12">
         <h2 className="text-forsythia text-xs font-mono uppercase tracking-[0.2em] font-bold mb-4 flex items-center gap-3">
          <span className="w-4 h-[1px] bg-forsythia"></span> Infrastructure
        </h2>
        <p className="text-3xl md:text-4xl font-bold text-arctic tracking-tight">Platform Capabilities</p>
      </div>

      {/* The Magic: CSS Grid applies on md: viewports (Bento). 
        Flex column applies on mobile (Accordion).
      */}
      <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-6">
        {coreFeatures.map((feature, index) => {
          const isActive = activeIndex === index;
          
          return (
            <div 
              key={feature.id}
              // Hover updates state on Desktop, Click updates on Mobile
              onMouseEnter={() => window.innerWidth >= 768 && setActiveIndex(index)}
              onClick={() => window.innerWidth < 768 && setActiveIndex(index)}
              className={`
                relative overflow-hidden rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer
                ${feature.colSpan}
                ${isActive ? 'bg-[#0d3b46] border-forsythia/50 shadow-[0_0_20px_rgba(255,200,1,0.05)]' : 'bg-nocturnal/40 border-arctic/10 hover:border-arctic/30'}
              `}
            >
              {/* Native WAAPI / CSS Accordion Logic for Mobile */}
              <div className="p-6 md:p-8 flex flex-col h-full">
                
                {/* Header Section (Always visible) */}
                <div className="flex items-center justify-between mb-2 md:mb-6">
                  <div className="flex items-center gap-4">
                    <span className={`text-2xl transition-transform duration-500 ${isActive ? 'scale-110' : 'scale-100 opacity-50'}`}>
                      {feature.icon}
                    </span>
                    <h3 className={`font-bold font-sans text-lg md:text-xl transition-colors duration-300 ${isActive ? 'text-forsythia' : 'text-arctic'}`}>
                      {feature.title}
                    </h3>
                  </div>
                  
                  {/* Mobile Accordion Indicator */}
                  <span className={`md:hidden text-arctic/50 font-mono transition-transform duration-500 ${isActive ? 'rotate-180' : 'rotate-0'}`}>
                    ▼
                  </span>
                </div>

                {/* Body Section:
                  On Mobile: Expands/Collapses via max-height CSS
                  On Desktop: Always visible, but opacity shifts based on active status
                */}
                <div 
                  className={`
                    transition-all duration-500 ease-in-out origin-top
                    md:max-h-[500px] md:opacity-100
                    ${isActive ? 'max-h-[200px] opacity-100 mt-4 md:mt-0' : 'max-h-0 opacity-0 md:opacity-40 overflow-hidden'}
                  `}
                >
                  <p className="text-arctic/70 leading-relaxed font-sans md:text-lg">
                    {feature.description}
                  </p>
                  
                  {/* Decorative Desktop Bento Corner */}
                  <div className={`hidden md:block absolute bottom-0 right-0 p-6 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="font-mono text-xs text-forsythia/40 tracking-widest uppercase">sys_node_{index}.active</span>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}