
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, Filter, ArrowUpRight, Grid, List, 
  Archive as ArchiveIcon, ShieldCheck, Cpu, 
  Layers, Zap, RefreshCcw, Box
} from 'lucide-react';
import { SavedDesign, MaisonType } from '../types';
import { MAISONS, CATEGORIES } from '../constants';

// Mock exhibition data representing "components/generated designs"
const EXHIBITION_PIECES: SavedDesign[] = [
  {
    id: 'MASTER-001',
    type: 'render',
    name: 'Structural Agbada v.1',
    url: 'https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2570&auto=format&fit=crop',
    timestamp: Date.now() - 86400000 * 2,
    config: {
      maison: 'Louis Vuitton',
      category: 'Men',
      type: 'Agbada',
      fabric: 'Aso Oke (Traditional)',
      color: '#927C5A',
      fit: 'Structural',
      batchId: 'LV-ARCH-01',
      originCountry: 'Nigeria',
      subCategory: 'None',
      lowerBodyPiece: 'Matching Trousers',
      inprint: 'Geometric',
      sleeve: 'Long',
      length: 'Midi',
      neckline: 'Mandarin',
      embroidery: 'Royal Crest',
      hardware: 'Palladium Zipper',
      headwear: 'Fila (Kufi)',
      patternPlacements: ['Neckline']
    },
    // Fix: Added missing required waterUsage property to meet DigitalTwinData interface
    twinData: {
      dppId: 'DPP-LV-9921',
      carbonScore: 1.2,
      waterUsage: 450,
      circularityIndex: 92,
      complianceStatus: 'Verified',
      compositionMap: [{ material: 'Silk', percentage: 60 }, { material: 'Cotton', percentage: 40 }],
      estimatedWeight: 1200,
      structuralIntegrity: 98
    }
  },
  {
    id: 'MASTER-002',
    type: 'render',
    name: 'Evening Gown "Stardust"',
    url: 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=2574&auto=format&fit=crop',
    timestamp: Date.now() - 86400000 * 5,
    config: {
      maison: 'Dior',
      category: 'Women',
      type: 'Evening Gown',
      fabric: 'Silk Charmeuse',
      color: '#F5F5F0',
      fit: 'Bias',
      batchId: 'DI-ARCH-04',
      originCountry: 'France',
      subCategory: 'None',
      lowerBodyPiece: 'None',
      inprint: 'None',
      sleeve: 'Sleeveless',
      length: 'Floor',
      neckline: 'Sweetheart',
      embroidery: 'Hand-beaded Crystals',
      hardware: 'Concealed Magnetic',
      headwear: 'None',
      patternPlacements: ['Chest']
    },
    // Fix: Added missing required waterUsage property to meet DigitalTwinData interface
    twinData: {
      dppId: 'DPP-DI-4412',
      carbonScore: 2.4,
      waterUsage: 800,
      circularityIndex: 85,
      complianceStatus: 'Verified',
      compositionMap: [{ material: 'Mulberry Silk', percentage: 100 }],
      estimatedWeight: 650,
      structuralIntegrity: 94
    }
  },
  {
    id: 'MASTER-003',
    type: 'render',
    name: 'Monolith Trench',
    url: 'https://images.unsplash.com/photo-1591360236480-9c6a4cb3a6de?q=80&w=2574&auto=format&fit=crop',
    timestamp: Date.now() - 86400000 * 10,
    config: {
      maison: 'Prada',
      category: 'Men',
      type: 'Trench Coat',
      fabric: 'Gabardine',
      color: '#121212',
      fit: 'Tailored',
      batchId: 'PR-ARCH-09',
      originCountry: 'Italy',
      subCategory: 'None',
      lowerBodyPiece: 'None',
      inprint: 'None',
      sleeve: 'Long',
      length: 'Maxi',
      neckline: 'Lapel',
      embroidery: 'None',
      hardware: 'Matte Carbon Studs',
      headwear: 'None',
      patternPlacements: []
    },
    // Fix: Added missing required waterUsage property to meet DigitalTwinData interface
    twinData: {
      dppId: 'DPP-PR-1022',
      carbonScore: 4.1,
      waterUsage: 1200,
      circularityIndex: 78,
      complianceStatus: 'Verified',
      compositionMap: [{ material: 'Nylon', percentage: 80 }, { material: 'Elastane', percentage: 20 }],
      estimatedWeight: 1400,
      structuralIntegrity: 99
    }
  }
];

const Archive: React.FC = () => {
  const [activeMaison, setActiveMaison] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Load user designs from localStorage
  const userVault: SavedDesign[] = useMemo(() => {
    const saved = localStorage.getItem('nova_vault');
    return saved ? JSON.parse(saved) : [];
  }, []);

  const allDesigns = [...EXHIBITION_PIECES, ...userVault];

  const filteredDesigns = useMemo(() => {
    return allDesigns.filter(d => {
      const matchesMaison = activeMaison === 'All' || d.config?.maison === activeMaison;
      const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           d.config?.type.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesMaison && matchesSearch;
    });
  }, [allDesigns, activeMaison, searchTerm]);

  return (
    <div className="min-h-screen bg-nova-bg pb-24">
      {/* Header Section */}
      <section className="pt-32 pb-20 px-6 md:px-10 border-b border-nova-border bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="max-w-3xl">
              <div className="flex items-center space-x-4 mb-8">
                <ArchiveIcon size={18} className="text-nova-accent" />
                <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-nova-accent">The Intelligence Archive</span>
              </div>
              <h1 className="font-serif text-6xl md:text-9xl tracking-tighter leading-[0.85] italic mb-12">Designed <span className="not-italic">Collection</span></h1>
              <p className="text-nova-gray text-lg md:text-2xl font-light leading-relaxed max-w-2xl">
                A surgical record of architectural silhouettes and digital twins. Exploring the intersection of heritage and generative engineering.
              </p>
            </div>

            <div className="flex flex-col space-y-6 w-full lg:w-[450px]">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Search Archive specimens..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-nova-bg border border-nova-border pl-14 pr-6 py-5 text-[10px) font-bold uppercase tracking-widest focus:outline-none focus:border-nova-black transition-all rounded-sm shadow-sm"
                />
                <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-nova-gray" />
              </div>
              <div className="flex items-center justify-between border-t border-nova-border pt-6">
                <div className="flex bg-nova-bg p-1 rounded-sm">
                   <button onClick={() => setViewMode('grid')} className={`p-2 transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-nova-gray'}`}><Grid size={16} /></button>
                   <button onClick={() => setViewMode('list')} className={`p-2 transition-all ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-nova-gray'}`}><List size={16} /></button>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-mono font-bold text-nova-gray">
                   <span>{filteredDesigns.length} SPECIMENS_LOGGED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtering Ribbon */}
      <div className="sticky top-[72px] md:top-[88px] z-50 bg-white/80 backdrop-blur-xl border-b border-nova-border px-6 md:px-10 py-4">
        <div className="max-w-[1440px] mx-auto flex items-center gap-4 overflow-x-auto custom-scrollbar no-scrollbar">
          <button 
            onClick={() => setActiveMaison('All')}
            className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-full border ${activeMaison === 'All' ? 'bg-nova-black text-white border-nova-black shadow-lg' : 'bg-transparent text-nova-gray border-nova-border hover:border-nova-black'}`}
          >
            All_Maisons
          </button>
          {MAISONS.map(m => (
            <button 
              key={m}
              onClick={() => setActiveMaison(m)}
              className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-full border whitespace-nowrap ${activeMaison === m ? 'bg-nova-black text-white border-nova-black shadow-lg' : 'bg-transparent text-nova-gray border-nova-border hover:border-nova-black'}`}
            >
              {m.replace(' ', '_')}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Content */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-10 py-20">
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className={`grid gap-12 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}
          >
            {filteredDesigns.map((design, i) => (
              <motion.div
                key={design.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className={`group bg-white border border-nova-border overflow-hidden transition-all duration-700 hover:shadow-3xl flex ${viewMode === 'list' ? 'flex-row h-72' : 'flex-col'}`}
              >
                {/* Visual Preview */}
                <div className={`relative overflow-hidden bg-nova-bg ${viewMode === 'list' ? 'w-1/3 h-full' : 'aspect-[3/4]'}`}>
                  <img 
                    src={design.url} 
                    className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" 
                    alt={design.name}
                  />
                  <div className="absolute inset-0 bg-nova-black/0 group-hover:bg-nova-black/10 transition-all" />
                  
                  {/* Hover Telemetry Overlay */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/90 backdrop-blur-md">
                     <div className="space-y-4 font-mono">
                        <div className="flex justify-between items-center border-b border-nova-border pb-2">
                           <span className="text-[8px] font-bold text-nova-gray uppercase">Composition</span>
                           <span className="text-[9px] font-bold text-nova-black">{design.twinData?.compositionMap?.[0]?.percentage}% {design.twinData?.compositionMap?.[0]?.material}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-nova-border pb-2">
                           <span className="text-[8px] font-bold text-nova-gray uppercase">Carbon_Impact</span>
                           <span className="text-[9px] font-bold text-amber-600">{design.twinData?.carbonScore}kg CO2e</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-nova-border pb-2">
                           <span className="text-[8px] font-bold text-nova-gray uppercase">Circularity</span>
                           <span className="text-[9px] font-bold text-emerald-600">{design.twinData?.circularityIndex}%</span>
                        </div>
                     </div>
                     <Link 
                      to="/studio" 
                      className="w-full py-4 bg-nova-black text-white text-[9px] font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-nova-accent transition-all shadow-xl"
                     >
                        <Zap size={14} /> Open_In_Studio
                     </Link>
                  </div>
                </div>

                {/* Metadata */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                       <span className="text-[9px] font-bold uppercase tracking-widest text-nova-accent mb-2 block">{design.config?.maison} Archive</span>
                       <h3 className="font-serif text-3xl italic group-hover:not-italic transition-all">{design.name}</h3>
                    </div>
                    {design.id.startsWith('MASTER') ? (
                       <div className="px-3 py-1 bg-nova-black text-white text-[8px] font-bold uppercase tracking-widest rounded-sm">Exhibition</div>
                    ) : (
                       <div className="px-3 py-1 bg-nova-bg text-nova-gray border border-nova-border text-[8px] font-bold uppercase tracking-widest rounded-sm">Vault_Spec</div>
                    )}
                  </div>

                  <div className="mt-auto pt-8 border-t border-nova-border flex items-center justify-between">
                    <div className="flex gap-4 items-center">
                       <div className="flex flex-col">
                          <span className="text-[8px] text-nova-gray font-mono uppercase">Blueprint_ID</span>
                          <span className="text-[10px] font-bold font-mono truncate max-w-[100px]">{design.id}</span>
                       </div>
                       <div className="h-6 w-[1px] bg-nova-border" />
                       <div className="flex flex-col">
                          <span className="text-[8px] text-nova-gray font-mono uppercase">Origin</span>
                          <span className="text-[10px] font-bold uppercase tracking-tighter">{design.config?.originCountry}</span>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full border border-nova-border flex items-center justify-center text-nova-gray hover:text-nova-black hover:border-nova-black transition-all cursor-pointer">
                          <ShieldCheck size={14} />
                       </div>
                       <div className="w-8 h-8 rounded-full border border-nova-border flex items-center justify-center text-nova-gray hover:text-nova-black hover:border-nova-black transition-all cursor-pointer">
                          <Cpu size={14} />
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredDesigns.length === 0 && (
          <div className="py-40 text-center flex flex-col items-center justify-center space-y-8">
            <Box size={60} className="text-nova-border animate-pulse" />
            <div className="space-y-2">
              <h2 className="font-serif text-4xl italic">Archive Depleted</h2>
              <p className="text-nova-gray uppercase text-xs font-bold tracking-widest">No specimens matched your refinement parameters.</p>
            </div>
            <button onClick={() => { setActiveMaison('All'); setSearchTerm(''); }} className="px-10 py-4 bg-nova-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-nova-accent transition-all flex items-center gap-4">
              <RefreshCcw size={14} /> Reset_Archive_Logic
            </button>
          </div>
        )}
      </main>

      {/* Bottom CTA Overlay */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 mt-20">
        <div className="bg-nova-black text-white p-12 md:p-24 rounded-sm flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-20 opacity-5 group-hover:opacity-10 transition-opacity">
            <ArchiveIcon size={400} />
          </div>
          <div className="relative z-10 max-w-xl">
             <h2 className="font-serif text-5xl md:text-7xl tracking-tighter leading-tight mb-8">Ready to <span className="italic">contribute</span> to the archive?</h2>
             <p className="text-nova-gray text-lg font-light leading-relaxed">Our generative engine is calibrated for your next silhouette. Start a new technical project now.</p>
          </div>
          <Link to="/studio" className="relative z-10 px-12 py-6 bg-white text-nova-black text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-nova-accent hover:text-white transition-all shadow-2xl flex items-center gap-4">
            Initialize_Studio <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Archive;
