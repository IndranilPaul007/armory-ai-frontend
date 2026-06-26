import { useRef } from 'react';

// The Multi-Dimensional Configuration Matrix (As required by rules)
const pricingMatrix = {
  baseTiers: {
    Starter: { USD: 0, EUR: 0, INR: 0 },
    Professional: { USD: 49, EUR: 45, INR: 4099 },
    Enterprise: { USD: 'Custom', EUR: 'Custom', INR: 'Custom' }
  },
  multipliers: {
    discountAnnual: 0.8 // 20% discount
  },
  symbols: { USD: '$', EUR: '€', INR: '₹' }
};

export default function PricingMatrix() {
  // We use refs instead of state to prevent ANY component re-renders
  const proPriceRef = useRef(null);
  const proCycleRef = useRef(null);
  const configRef = useRef({ currency: 'USD', cycle: 'monthly' });

  // Imperative DOM Update Function - isolated strictly to text nodes
  const updateEngine = (newCurrency, newCycle) => {
    configRef.current = { currency: newCurrency || configRef.current.currency, cycle: newCycle || configRef.current.cycle };
    
    if (!proPriceRef.current) return;

    const { currency, cycle } = configRef.current;
    const symbol = pricingMatrix.symbols[currency];
    let proValue = pricingMatrix.baseTiers.Professional[currency];

    // Apply Math Logic Matrix
    if (cycle === 'annual') {
      proValue = Math.floor(proValue * pricingMatrix.multipliers.discountAnnual);
    }

    // Direct DOM text injection
    proPriceRef.current.textContent = `${symbol}${proValue}`;
    proCycleRef.current.textContent = cycle === 'annual' ? '/yr' : '/mo';
    
    // UI Polish for the active buttons (Using standard DOM class toggling)
    document.querySelectorAll('.billing-btn').forEach(btn => btn.classList.remove('bg-forsythia', 'text-nocturnal'));
    document.getElementById(`btn-${cycle}`).classList.add('bg-forsythia', 'text-nocturnal');
    
    document.querySelectorAll('.currency-btn').forEach(btn => btn.classList.remove('border-forsythia', 'text-forsythia'));
    document.getElementById(`btn-${currency}`).classList.add('border-forsythia', 'text-forsythia');
  };

  return (
    <section className="w-full relative z-10 px-6">
      <div className="bg-nocturnal/60 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] border border-arctic/10 shadow-2xl overflow-hidden relative">
        
        {/* Background Tech Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-forsythia/5 blur-[100px] pointer-events-none rounded-full"></div>

        {/* Header & Controls Matrix */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 border-b border-arctic/10 pb-10 gap-8 relative z-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-mono font-bold text-arctic mb-4">
              Select Your <span className="text-forsythia">Core</span>
            </h2>
            <p className="text-arctic/60 font-sans text-lg">Dynamic compute allocation based on your neural footprint.</p>
          </div>

          {/* Feature 1 UI: Billing & Currency Toggles */}
          <div className="flex flex-col gap-4 items-center md:items-end font-sans">
            <div className="flex bg-[#0d3b46] p-1 rounded-xl border border-arctic/10 shadow-inner">
              <button id="btn-monthly" onClick={() => updateEngine(null, 'monthly')} className="billing-btn bg-forsythia text-nocturnal px-6 py-2 rounded-lg font-bold transition-all duration-300 text-sm uppercase tracking-wider">
                Monthly
              </button>
              <button id="btn-annual" onClick={() => updateEngine(null, 'annual')} className="billing-btn text-arctic/60 hover:text-arctic px-6 py-2 rounded-lg font-bold transition-all duration-300 text-sm uppercase tracking-wider">
                Annual <span className="text-forsythia ml-1 opacity-80">-20%</span>
              </button>
            </div>
            
            <div className="flex gap-2">
              {['USD', 'EUR', 'INR'].map((curr) => (
                <button 
                  key={curr} 
                  id={`btn-${curr}`}
                  onClick={() => updateEngine(curr, null)} 
                  className={`currency-btn px-4 py-1 rounded border ${curr === 'USD' ? 'border-forsythia text-forsythia' : 'border-arctic/20 text-arctic/50'} text-xs font-mono font-bold hover:border-forsythia hover:text-forsythia transition-colors duration-300`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 font-sans">
          {/* Pro Plan - Highlighted (Using Ref to isolate state) */}
          <div className="p-8 bg-gradient-to-br from-[#114C5A] to-[#0d3b46] rounded-2xl border-2 border-forsythia shadow-[0_0_30px_rgba(255,200,1,0.1)] flex flex-col transform md:-translate-y-4">
            <div className="inline-block bg-forsythia text-nocturnal px-3 py-1 rounded text-xs font-mono font-bold tracking-widest mb-6 w-max">DEPLOYMENT READY</div>
            <h3 className="text-2xl font-bold text-arctic mb-2">Professional</h3>
            <p className="text-forsythia text-5xl font-mono font-black mb-8 flex items-baseline">
              <span ref={proPriceRef}>$49</span>
              <span ref={proCycleRef} className="text-lg text-arctic/40 font-sans font-normal ml-2">/mo</span>
            </p>
            <ul className="text-arctic/70 space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3"><span className="text-forsythia">▹</span> High-Performance 3D Core</li>
              <li className="flex items-center gap-3"><span className="text-forsythia">▹</span> Real-Time Data Pipeline</li>
              <li className="flex items-center gap-3"><span className="text-forsythia">▹</span> Multi-currency Isolation</li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-forsythia text-nocturnal font-bold font-sans uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(255,200,1,0.2)]">
              Initialize Instance
            </button>
          </div>
          
          {/* Other static visual tiers can go here to fill the grid, keeping them static saves DOM weight */}
          <div className="p-8 bg-[#0a2e37] rounded-2xl border border-arctic/10 flex flex-col opacity-60 pointer-events-none grayscale">
            <h3 className="text-xl font-bold text-arctic mb-2">Starter</h3>
            <p className="text-arctic text-4xl font-mono font-black mb-8">N/A</p>
            <p className="text-arctic/40 text-sm mt-auto">Capacity currently full for Starter nodes.</p>
          </div>
          <div className="p-8 bg-[#0a2e37] rounded-2xl border border-arctic/10 flex flex-col">
            <h3 className="text-xl font-bold text-arctic mb-2">Enterprise</h3>
            <p className="text-arctic text-4xl font-mono font-black mb-8">Custom</p>
            <ul className="text-arctic/50 space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3">▹ Uncapped Render Nodes</li>
              <li className="flex items-center gap-3">▹ Dedicated Architect</li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-arctic/5 text-arctic font-bold font-sans hover:bg-arctic/10 transition-colors border border-arctic/20">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}