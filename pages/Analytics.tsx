
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SustainableSupplier } from '../types';
import { ShieldCheck, Leaf, Truck, MapPin, Download, ExternalLink, Star, Ruler, Info, Sparkles, Activity, Droplets } from 'lucide-react';

const STATIC_SUPPLIERS: (SustainableSupplier & { images: string[] })[] = [
  { id: 'SUP-001', name: 'Lagos Textile Hub', material: 'Aso Oke, Raw Cotton', leadTime: '14 Days', rating: 4.8, sustainabilityScore: 92, location: 'Lagos, Nigeria', co2PerKg: 1.2, waterPerKg: 15, images: ['https://images.unsplash.com/photo-1545042746-9904944b9384?q=80&w=2574&auto=format&fit=crop'], website: '#', contact: 'contact@lagostextile.com' },
  { id: 'SUP-002', name: 'Biella Wool Mills', material: 'Merino Wool, Cashmere', leadTime: '21 Days', rating: 4.9, sustainabilityScore: 88, location: 'Biella, Italy', co2PerKg: 3.5, waterPerKg: 42, images: ['https://images.unsplash.com/photo-1524230572899-a752b3835840?q=80&w=2672&auto=format&fit=crop'], website: '#', contact: 'sales@biella.it' },
  { id: 'SUP-003', name: 'Kyoto Heritage Silk', material: 'Mulberry Silk', leadTime: '28 Days', rating: 5.0, sustainabilityScore: 96, location: 'Kyoto, Japan', co2PerKg: 2.1, waterPerKg: 25, images: ['https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=2512&auto=format&fit=crop'], website: '#', contact: 'export@kyotoheritage.jp' },
  { id: 'SUP-004', name: 'Normandy Flax', material: 'European Linen', leadTime: '10 Days', rating: 4.7, sustainabilityScore: 94, location: 'Normandy, France', co2PerKg: 0.8, waterPerKg: 8, images: ['https://images.unsplash.com/photo-1506806732259-39c2d4a78473?q=80&w=2670&auto=format&fit=crop'], website: '#', contact: 'mills@normandy.fr' },
];

const FabricSourcing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Verified Mills' | 'Material Index' | 'ESG Compliance'>('Verified Mills');
  const [aiSuppliers, setAiSuppliers] = useState<SustainableSupplier[]>([]);

  useEffect(() => {
    const saved = sessionStorage.getItem('suggested_suppliers');
    if (saved) {
      try {
        setAiSuppliers(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse suggested suppliers", e);
      }
    }
  }, []);

  const allSuppliers = [...aiSuppliers, ...STATIC_SUPPLIERS];

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12 md:py-24 bg-nova-bg/30">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 md:mb-32 gap-10">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-4 mb-6">
            <ShieldCheck size={18} className="text-nova-accent" />
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-nova-accent">Mandated Transparency Network</span>
          </div>
          <h1 className="font-serif text-5xl md:text-8xl tracking-tighter mb-10 italic">Textile <span className="not-italic">Governance</span></h1>
          <p className="text-nova-gray font-light leading-relaxed text-sm md:text-lg max-w-xl">
            EU CSDDD Compliance Engine. Verifiable proof of origin and real-time environmental impact calculations for every fiber selected.
          </p>
        </div>
        <div className="flex bg-white p-1.5 rounded-sm border border-nova-border shadow-xl">
          {(['Verified Mills', 'Material Index', 'ESG Compliance'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-8 py-3 text-[10px] uppercase tracking-widest font-bold transition-all ${activeTab === tab ? 'bg-nova-black shadow-lg text-white' : 'text-nova-gray hover:text-nova-black'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {activeTab === 'Verified Mills' && allSuppliers.map((mill, i) => {
            const isAI = aiSuppliers.some(s => s.id === mill.id);
            return (
              <motion.div key={mill.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className={`group bg-white border border-nova-border flex flex-col md:flex-row overflow-hidden hover:shadow-3xl transition-all duration-700 ${isAI ? 'ring-1 ring-nova-accent/20' : ''}`}>
                <div className="w-full md:w-1/2 aspect-square md:aspect-auto overflow-hidden bg-nova-bg relative">
                  <img src={(mill as any).images?.[0] || `https://loremflickr.com/800/800/fabric?lock=${i}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" alt={mill.name} />
                  {isAI && (
                    <div className="absolute top-4 left-4 bg-nova-accent text-white px-3 py-1.5 text-[8px] font-bold uppercase tracking-widest flex items-center gap-2 shadow-xl backdrop-blur-sm bg-nova-accent/90">
                      <Sparkles size={10} /> AI Authenticated
                    </div>
                  )}
                </div>
                <div className="w-full md:w-1/2 p-10 flex flex-col">
                  <div className="flex justify-between items-start mb-10">
                    <div className="text-[10px] font-mono text-nova-gray uppercase tracking-widest flex items-center gap-2">
                      <MapPin size={12} /> {mill.location}
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-nova-bg border border-nova-border rounded-full text-[10px] font-bold">
                      <Star size={10} className="fill-nova-accent text-nova-accent" /> {mill.rating}
                    </div>
                  </div>
                  <h3 className="font-serif text-4xl mb-6 group-hover:italic transition-all">{mill.name}</h3>
                  <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-nova-bg/30 border border-nova-border">
                          <span className="text-[8px] uppercase font-bold tracking-widest text-nova-gray block mb-1 flex items-center gap-1"><Activity size={8} /> CO2 Impact</span>
                          <span className="text-xl font-serif text-amber-600">{mill.co2PerKg} kg/kg</span>
                       </div>
                       <div className="p-4 bg-nova-bg/30 border border-nova-border">
                          <span className="text-[8px] uppercase font-bold tracking-widest text-nova-gray block mb-1 flex items-center gap-1"><Droplets size={8} /> Water Usage</span>
                          <span className="text-xl font-serif text-blue-600">{mill.waterPerKg} L/kg</span>
                       </div>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest font-bold text-nova-gray block mb-2 opacity-50">Industrial Grade</span>
                      <p className="text-sm font-medium leading-relaxed">{mill.material}</p>
                    </div>
                  </div>
                  <div className="mt-12 pt-8 border-t border-nova-border flex items-center justify-between">
                    <button className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-3 hover:text-nova-accent transition-colors">
                      <span>Technical Sheet</span>
                      <Download size={14} />
                    </button>
                    <a href={mill.website} target="_blank" rel="noopener noreferrer" className="p-3 hover:bg-nova-black hover:text-white border border-nova-border rounded-full transition-all">
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {activeTab === 'Material Index' && (
             <div className="col-span-full grid grid-cols-1 md:grid-cols-4 gap-8">
               {[
                 { k: 'Giza Cotton', p: '$14.20/m', v: '+2.1%', co2: '1.2kg', h2o: '15L', d: 'Premium extra-long staple from Nile Delta.' },
                 { k: 'Mulberry Silk', p: '$48.50/m', v: '-0.4%', co2: '2.5kg', h2o: '30L', d: 'Charmeuse weave, 19 momme, sustainable farm.' },
                 { k: 'Pure Tech Fiber', p: '$32.10/m', v: '+1.2%', co2: '-0.5kg', h2o: '12L', d: 'Carbon-capturing fabric (Stella Preferred).' },
                 { k: 'Raw Aso Oke', p: '$24.00/m', v: '0.0%', co2: '0.9kg', h2o: '5L', d: 'Hand-loomed cotton-silk blend, zero-energy weave.' }
               ].map((mat, i) => (
                 <div key={i} className="bg-white border border-nova-border p-10 hover:shadow-xl transition-all">
                   <h4 className="text-[11px] font-bold uppercase tracking-widest text-nova-gray mb-8">{mat.k}</h4>
                   <div className="flex items-end justify-between mb-8">
                     <span className="text-4xl font-serif">{mat.p}</span>
                     <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${mat.v.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-nova-bg text-nova-gray'}`}>{mat.v}</span>
                   </div>
                   <div className="grid grid-cols-2 gap-2 mb-8 text-[9px] font-mono uppercase">
                      <div className="flex flex-col"><span className="opacity-40">CO2</span><span className="text-amber-600">{mat.co2}</span></div>
                      <div className="flex flex-col"><span className="opacity-40">H2O</span><span className="text-blue-600">{mat.h2o}</span></div>
                   </div>
                   <p className="text-xs text-nova-gray font-light leading-relaxed">{mat.d}</p>
                 </div>
               ))}
             </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default FabricSourcing;
