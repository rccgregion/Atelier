import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CATEGORIES,
  MAISONS,
  MAISONS_BY_COUNTRY,
  ORIGIN_COUNTRIES,
  GARMENT_TYPES_BY_CATEGORY,
  FABRICS, 
  EMBROIDERY_PATTERNS,
  HEADWEAR_BY_CATEGORY,
  FITS,
  LENGTHS,
  SLEEVES,
  NECKLINES,
  GARMENT_PRESETS,
  Preset
} from '../constants';
import { GarmentConfig, SustainableSupplier, SavedDesign, DesignDNA, HardwareType, DigitalTwinData, MaisonType } from '../types';
import { 
  generateGarmentIllustration, 
  findSustainableSuppliers, 
  generatePatternSpec,
  generateFromSketch,
  generate3DVisualization,
  analyzeDesignDNA,
  simulateFabricPhysics,
  generateDigitalTwin
} from '../services/geminiService';
import { SecurityService } from '../services/securityService';
import NovaAgent from '../components/NovaAgent';
import { 
  Sparkles, Sliders, CheckCircle2, X, Mars, Venus, Baby, Search,
  ZoomIn, ZoomOut, Maximize2, Wand, RefreshCcw, Sidebar as SidebarIcon, ChevronDown as ChevronDownIcon, 
  Truck, Leaf, PlusCircle, Command, Archive, Save, Beaker, Bookmark, FilePlus, Briefcase, 
  ArrowUpRight, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Pipette, Hash,
  Pencil, Eye, Box, AlertCircle, Key, Cpu, Scale, Ruler, Zap, Info, ShieldCheck, Database, FileCode,
  Download, Activity, Globe, Layers, BarChart3
} from 'lucide-react';

const CURATED_COLORS = [
  { name: 'Midnight', hex: '#121212' },
  { name: 'Raw Silk', hex: '#F5F5F0' },
  { name: 'Nova Ochre', hex: '#927C5A' },
  { name: 'Greige Archive', hex: '#B7B1A5' },
  { name: 'Slate', hex: '#2D3E4E' },
  { name: 'Bone', hex: '#E2E2D9' },
  { name: 'Umber', hex: '#5D4037' },
  { name: 'Graphite', hex: '#3C3C3C' },
  { name: 'Crimson Archive', hex: '#A60000' },
  { name: 'Military Mint', hex: '#009B4D' },
  { name: 'Terracotta Luxe', hex: '#FF5F00' },
  { name: 'Prussian Blue', hex: '#003153' },
  { name: 'Forest', hex: '#1B4332' },
  { name: 'Bordeaux', hex: '#4A0E0E' },
  { name: 'Royal Indigo', hex: '#002366' },
  { name: 'Marigold', hex: '#EAA221' },
  { name: 'Metallic Silver', hex: '#C0C0C0' },
  { name: 'Champagne Gold', hex: '#D4AF37' },
  { name: 'Chartreuse', hex: '#7FFF00' },
  { name: 'Electric Cobalt', hex: '#0047AB' },
  { name: 'Gunmetal', hex: '#2A3439' },
  { name: 'Sage', hex: '#87917C' },
  { name: 'Ghost Gray', hex: '#E4E4E7' },
  { name: 'Basalt', hex: '#212121' },
];

const HARDWARE_OPTIONS: HardwareType[] = [
  'None', 'Palladium Zipper', 'Mother of Pearl Buttons', 'Horn Toggle', 'Matte Carbon Studs', 'Gold Leaf Fasteners', 'Concealed Magnetic',
  'Recycled Brass', 'Swarovski Crystal', 'PVD Coated Steel', 'Ruthenium Finish', 'Polished Nickel', 'Engraved Logo Studs',
  'Hand-painted Enamel', 'Exotic Leather Trim', 'Braided Cord', 'Velvet Ribbon', 'Gunmetal eyelets'
];

const DEFAULT_CONFIG: GarmentConfig = {
  maison: 'Louis Vuitton',
  category: 'Men', subCategory: 'None', type: 'Tailored Suit', lowerBodyPiece: 'None', fabric: 'Super 150s Wool', 
  inprint: 'None', fit: 'Tailored', color: '#121212', sleeve: 'Long', 
  length: 'Midi', neckline: 'Lapel', embroidery: 'None', hardware: 'Polished Nickel', headwear: 'None',
  patternPlacements: ['Neckline', 'Chest'],
  batchId: `BATCH-${Math.floor(Math.random()*100000)}`,
  originCountry: 'France'
};

const TelemetryHUD: React.FC<{ config: GarmentConfig; twinData?: DigitalTwinData }> = ({ config, twinData }) => {
  const yardage = config.length === 'Maxi' || config.length === 'Floor' ? '4.5m' : '2.8m';
  const weight = twinData?.estimatedWeight ? `${(twinData.estimatedWeight / 1000).toFixed(2)}kg` : 'Calculating...';
  const structuralScore = twinData?.structuralIntegrity || 85;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute bottom-24 md:bottom-28 right-4 md:right-8 z-40 bg-white/80 backdrop-blur-xl border border-nova-border p-4 md:p-5 rounded-2xl shadow-2xl w-48 md:w-56 space-y-3 md:space-y-4 font-mono pointer-events-none"
    >
      <div className="flex items-center justify-between">
        <span className="text-[7px] md:text-[8px] font-bold text-nova-gray uppercase tracking-widest">Maison</span>
        <span className="text-[9px] md:text-[10px] font-bold text-nova-black truncate max-w-[80px]">{config.maison}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[7px] md:text-[8px] font-bold text-nova-gray uppercase tracking-widest">Mass</span>
        <span className="text-[9px] md:text-[10px] font-bold text-nova-black">{weight}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[7px] md:text-[8px] font-bold text-nova-gray uppercase tracking-widest">Physics</span>
        <span className="text-[9px] md:text-[10px] font-bold text-emerald-600">{structuralScore}%</span>
      </div>
      <div className="pt-2 border-t border-nova-border flex items-center gap-2">
        <Cpu size={10} className="text-nova-accent animate-pulse" />
        <span className="text-[6px] md:text-[7px] font-bold uppercase tracking-widest text-nova-gray">Engine Sync: Active</span>
      </div>
    </motion.div>
  );
};

const CustomSelect: React.FC<{
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}> = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) { setIsOpen(false); }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  return (
    <div className="relative w-full" ref={containerRef}>
      {label && <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-nova-gray mb-2 block">{label}</label>}
      <button type="button" onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between bg-nova-bg/30 border border-nova-border px-3 py-2.5 text-[10px] uppercase font-bold tracking-[0.1em] hover:border-nova-black transition-all group rounded-sm" >
        <span className="truncate pr-2">{value}</span>
        <ChevronDownIcon size={12} className={`text-nova-gray group-hover:text-nova-black transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="absolute left-0 right-0 top-full mt-1 bg-white border border-nova-border shadow-[0_20px_40px_rgba(0,0,0,0.12)] z-[100] max-h-56 overflow-y-auto custom-scrollbar rounded-sm" >
            <div className="py-1">
              {options.map((opt) => (
                <button key={opt} type="button" onClick={() => { onChange(opt); setIsOpen(false); }} className={`w-full text-left px-4 py-3 text-[10px] uppercase font-bold tracking-tight transition-all flex items-center justify-between ${value === opt ? 'bg-nova-black text-white' : 'text-nova-gray hover:bg-nova-bg hover:text-nova-black'}`} >
                  <span className="truncate">{opt}</span>
                  {value === opt && <CheckCircle2 size={10} className="text-nova-accent ml-2" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Studio: React.FC = () => {
  const location = useLocation();
  const [config, setConfig] = useState<GarmentConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    if (location.state && location.state.config) {
      handleConfigChange(location.state.config);
    }
  }, [location.state]);

  const [vault, setVault] = useState<SavedDesign[]>(() => {
    const saved = localStorage.getItem('nova_vault');
    return saved ? JSON.parse(saved) : [];
  });

  const availableMaisons = useMemo(() => {
    return MAISONS_BY_COUNTRY[config.originCountry] || [];
  }, [config.originCountry]);

  // Sync maison when country changes
  useEffect(() => {
    if (availableMaisons.length > 0 && !availableMaisons.includes(config.maison)) {
      handleConfigChange({ maison: availableMaisons[0] });
    }
  }, [availableMaisons, config.maison]);

  // Reset defaults based on garment type
  useEffect(() => {
    if (config.type === 'Agbada' || config.type === 'Kaftan' || config.type === 'Senator Wear' || config.type === 'Buba & Soro') {
      handleConfigChange({ neckline: 'Mandarin', length: 'Midi' });
    } else if (config.type === 'Evening Gown' || config.type === 'Ball Gown') {
      handleConfigChange({ neckline: 'Sweetheart', length: 'Floor' });
    } else if (config.type === 'Tailored Suit' || config.type === 'Tuxedo') {
      handleConfigChange({ neckline: 'Lapel', length: 'Midi' });
    }
  }, [config.type]);

  const [viewState, setViewState] = useState({ scale: 1, x: 0, y: 0 });
  const [illustrationUrl, setIllustrationUrl] = useState<string>('');
  const [twinData, setTwinData] = useState<DigitalTwinData | undefined>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAgent, setShowAgent] = useState(false);
  const [error, setError] = useState<{ message: string; code?: string } | null>(null);
  const [activeViewportMode, setActiveViewportMode] = useState<'2D' | '3D'>('2D');
  const [leftPanelVisible, setLeftPanelVisible] = useState(window.innerWidth > 1024);
  const [rightPanelVisible, setRightPanelVisible] = useState(false);
  const [activePanel, setActivePanel] = useState<'blueprint' | 'innovation' | 'sourcing'>('blueprint');
  const [rightPanelTab, setRightPanelTab] = useState<'vault' | 'dpp' | 'synthesis'>('vault');
  const [patternPrompt, setPatternPrompt] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [editPrompt, setEditPrompt] = useState('');
  const [importedSketch, setImportedSketch] = useState<string | null>(null);
  const [heritageSketch, setHeritageSketch] = useState<string | null>(null);
  const [isMultiViewRequested, setIsMultiViewRequested] = useState(true);

  useEffect(() => {
    localStorage.setItem('nova_vault', JSON.stringify(vault));
  }, [vault]);

  const handleConfigChange = (newConfig: Partial<GarmentConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const handleGenerate = async (updatedConfig?: Partial<GarmentConfig>, modeOverride?: '2D' | '3D') => {
    if (!SecurityService.throttle('generate-design', 1000)) return;
    setError(null);
    setIsGenerating(true);
    const currentMode = modeOverride || activeViewportMode;
    const finalConfig = updatedConfig ? { ...config, ...updatedConfig } : config;
    if (updatedConfig) setConfig(finalConfig);
    
    try {
      const aistudio = (window as any).aistudio;
      if (aistudio && !(await aistudio.hasSelectedApiKey())) {
        await aistudio.openSelectKey();
      }

      let url = '';
      if (currentMode === '3D') {
        url = await generate3DVisualization(finalConfig, importedSketch || undefined);
      } else if (importedSketch) {
        url = await generateFromSketch(importedSketch, finalConfig, '2D', isMultiViewRequested);
      } else {
        url = await generateGarmentIllustration(finalConfig);
      }
      setIllustrationUrl(url);
      
      const dna = await analyzeDesignDNA(url, heritageSketch || undefined);
      const physics = await simulateFabricPhysics(finalConfig, url);
      const twin = await generateDigitalTwin(finalConfig, dna);
      
      setTwinData({
        ...twin,
        estimatedWeight: physics.weightGrams,
        structuralIntegrity: physics.structuralScore,
        complianceStatus: 'Verified'
      });

      if (modeOverride) setActiveViewportMode(modeOverride);
    } catch (err: any) { 
      const msg = err?.message || JSON.stringify(err);
      if (msg.includes("403") || msg.includes("entity was not found")) {
        setError({ message: "Maison access denied. Please select a Paid API key.", code: 'AUTH_REQUIRED' });
      } else {
        setError({ message: "Synthesis interrupted. Please verify parameters." });
      }
    } finally { setIsGenerating(false); }
  };

  const handleClearWorkspace = () => {
    setConfig(DEFAULT_CONFIG);
    setIllustrationUrl('');
    setImportedSketch(null);
    setHeritageSketch(null);
    setTwinData(undefined);
    setViewState({ scale: 1, x: 0, y: 0 });
    setError(null);
  };

  const handleSaveToVault = (type: 'sketch' | 'render' | 'specimen', url: string, dna?: DesignDNA) => {
    const newItem: SavedDesign = {
      id: `NOVA-${Date.now()}`,
      type,
      url,
      name: dna ? `Specimen ${vault.length + 1}` : `${config.type} Design`,
      timestamp: Date.now(),
      dna,
      config: type === 'render' ? config : undefined,
      twinData: twinData
    };
    setVault(prev => [newItem, ...prev]);
  };

  const handleSketchUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'imported' | 'heritage') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (target === 'imported') setImportedSketch(event.target?.result as string);
      else setHeritageSketch(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex-1 flex w-full h-full bg-nova-bg overflow-hidden relative">
      {/* SIDEBAR WRAPPER - Mobile Aware */}
      <AnimatePresence mode="popLayout">
        {leftPanelVisible && (
          <motion.aside 
            initial={{ x: -340 }} 
            animate={{ x: 0 }} 
            exit={{ x: -340 }} 
            className="fixed lg:relative top-0 left-0 w-full lg:w-[340px] h-full bg-white border-r border-nova-border flex flex-col z-[150] lg:z-[60] shadow-2xl shrink-0"
          >
            <div className="flex border-b border-nova-border h-16 shrink-0 relative">
              <button onClick={() => setActivePanel('blueprint')} className={`flex-1 text-[9px] font-bold uppercase tracking-[0.1em] flex flex-col items-center justify-center gap-1 ${activePanel === 'blueprint' ? 'bg-nova-black text-white' : 'text-nova-gray hover:bg-nova-bg'}`}><Sliders size={12} /> Blueprint</button>
              <button onClick={() => setActivePanel('innovation')} className={`flex-1 text-[9px] font-bold uppercase tracking-[0.1em] flex flex-col items-center justify-center gap-1 ${activePanel === 'innovation' ? 'bg-zinc-800 text-white' : 'text-nova-gray hover:bg-nova-bg'}`}><Zap size={12} /> Innovation</button>
              <button onClick={() => setActivePanel('sourcing')} className={`flex-1 text-[9px] font-bold uppercase tracking-[0.1em] flex flex-col items-center justify-center gap-1 ${activePanel === 'sourcing' ? 'bg-nova-accent text-white' : 'text-nova-gray hover:bg-nova-bg'}`}><Truck size={12} /> Sourcing</button>
              
              {/* Mobile Close Button */}
              <button onClick={() => setLeftPanelVisible(false)} className="lg:hidden absolute top-4 right-4 p-2 text-nova-black">
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 md:p-8 custom-scrollbar space-y-10 pb-40">
              {activePanel === 'blueprint' ? (
                <>
                  <section className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[8px] font-bold uppercase tracking-widest text-nova-gray">Origin</label>
                        <select value={config.originCountry} onChange={(e) => handleConfigChange({ originCountry: e.target.value })} className="w-full bg-nova-bg/30 border border-nova-border p-2.5 text-[10px] font-bold uppercase outline-none focus:border-nova-black">
                          {ORIGIN_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] font-bold uppercase tracking-widest text-nova-gray">Batch ID</label>
                        <input value={config.batchId} onChange={(e) => handleConfigChange({ batchId: e.target.value })} className="w-full bg-nova-bg/30 border border-nova-border p-2.5 text-[10px] font-mono outline-none focus:border-nova-black" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-nova-gray mb-2 block">Maison Entity</label>
                      <CustomSelect label="" value={config.maison} options={availableMaisons} onChange={(val) => handleConfigChange({ maison: val as MaisonType })} />
                    </div>
                  </section>

                  <section className="bg-nova-bg/30 p-5 border border-dashed border-nova-border rounded-lg">
                    <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-nova-accent block mb-3 flex items-center gap-2"><Pencil size={12} /> Digital Draft</label>
                    {importedSketch ? (
                      <div className="space-y-4">
                        <div className="relative group aspect-[3/4] rounded-sm overflow-hidden border border-nova-border shadow-inner bg-white">
                          <img src={importedSketch} className="w-full h-full object-contain" alt="Draft" />
                          <button onClick={() => setImportedSketch(null)} className="absolute top-2 right-2 p-1.5 bg-nova-black/80 text-white rounded-full"><X size={12} /></button>
                        </div>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center aspect-[3/4] border-2 border-dashed border-nova-border hover:border-nova-accent cursor-pointer transition-all bg-white group">
                        <PlusCircle size={24} className="text-nova-gray group-hover:text-nova-accent mb-2" />
                        <span className="text-[9px] font-bold uppercase text-nova-gray">Import Silhouette</span>
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleSketchUpload(e, 'imported')} />
                      </label>
                    )}
                  </section>

                  <section className="space-y-6">
                    <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-nova-gray mb-4 block">Design Logic</label>
                    <div className="grid grid-cols-3 gap-1 mb-4">
                      {CATEGORIES.map(cat => (
                        <button key={cat} onClick={() => handleConfigChange({ category: cat })} className={`px-2 py-3 text-[9px] border transition-all flex flex-col items-center gap-2 ${config.category === cat ? 'bg-nova-black text-white border-nova-black' : 'border-nova-border hover:border-nova-black'}`}>
                          {cat === 'Men' ? <Mars size={12} /> : cat === 'Women' ? <Venus size={12} /> : <Baby size={12} />}
                          <span className="font-bold uppercase">{cat}</span>
                        </button>
                      ))}
                    </div>
                    <CustomSelect label="Primary Piece" value={config.type} options={GARMENT_TYPES_BY_CATEGORY[config.category][config.subCategory] || GARMENT_TYPES_BY_CATEGORY[config.category]['None']} onChange={(val) => handleConfigChange({ type: val as any })} />
                  </section>
                  
                  <section className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <CustomSelect label="Fabric" value={config.fabric} options={FABRICS} onChange={(val) => handleConfigChange({ fabric: val })} />
                      <CustomSelect label="Hardware" value={config.hardware} options={HARDWARE_OPTIONS} onChange={(val) => handleConfigChange({ hardware: val as HardwareType })} />
                    </div>
                  </section>
                  
                  <section>
                    <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-nova-gray mb-4 block">Archive Colors</label>
                    <div className="grid grid-cols-6 gap-2 bg-nova-bg/20 p-2 border border-nova-border/30 rounded-sm mb-4">
                      {CURATED_COLORS.map(c => (
                        <button key={c.name} onClick={() => handleConfigChange({ color: c.hex })} className={`aspect-square rounded-sm border-2 transition-transform ${config.color.toLowerCase() === c.hex.toLowerCase() ? 'border-nova-black scale-110 shadow-lg z-10' : 'border-transparent hover:scale-105'}`} style={{ backgroundColor: c.hex }} />
                      ))}
                    </div>
                  </section>
                </>
              ) : activePanel === 'innovation' ? (
                <div className="space-y-12">
                   <section className="bg-zinc-900 text-white p-6 rounded-lg space-y-4">
                    <div className="flex items-center gap-3 mb-2 text-nova-accent">
                      <Scale size={18} />
                      <h3 className="text-[10px] font-bold uppercase tracking-widest">Heritage Mapping</h3>
                    </div>
                    {heritageSketch ? (
                      <div className="relative aspect-video rounded-sm overflow-hidden border border-white/10">
                        <img src={heritageSketch} className="w-full h-full object-cover" alt="Heritage" />
                        <button onClick={() => setHeritageSketch(null)} className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full"><X size={10} /></button>
                      </div>
                    ) : (
                      <label className="w-full py-4 border border-dashed border-white/20 rounded-sm flex flex-col items-center justify-center cursor-pointer hover:border-nova-accent transition-all">
                        <Archive size={16} className="mb-2 opacity-50" />
                        <span className="text-[8px] font-bold uppercase">Upload Heritage Spec</span>
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleSketchUpload(e, 'heritage')} />
                      </label>
                    )}
                  </section>
                </div>
              ) : (
                <div className="space-y-8">
                  <section className="bg-nova-bg/30 p-6 rounded-sm border border-nova-border/50">
                    <div className="flex items-center gap-3 mb-6"><Leaf size={16} className="text-emerald-600" /><h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">Procurement ESG</h3></div>
                  </section>
                </div>
              )}
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-nova-border z-[70] shadow-2xl">
              <button onClick={() => handleGenerate()} disabled={isGenerating} className="w-full bg-nova-black text-white py-5 text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-nova-accent transition-all shadow-2xl flex items-center justify-center gap-4 active:scale-95">
                <RefreshCcw size={18} className={isGenerating ? 'animate-spin' : ''} />
                <span>{isGenerating ? 'Simulating...' : 'Sync Digital Twin'}</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <main className="flex-grow flex flex-col relative h-full bg-nova-bg overflow-hidden drafting-grid">
        {/* TOP TOOLBAR - Mobile Responsive */}
        <div className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center bg-white/95 backdrop-blur-xl border border-nova-border rounded-full px-4 md:px-5 py-2 shadow-2xl space-x-2 md:space-x-3">
          <button onClick={() => { setLeftPanelVisible(!leftPanelVisible); setRightPanelVisible(false); }} className={`p-2 md:p-2.5 rounded-full ${leftPanelVisible ? 'bg-nova-black text-white shadow-md' : 'hover:bg-nova-bg text-nova-gray'}`} title="Panel Control"><SidebarIcon size={16} /></button>
          <div className="w-[1px] h-6 bg-nova-border/50" />
          <div className="flex bg-nova-bg/30 p-1 rounded-full border border-nova-border">
             <button onClick={() => setActiveViewportMode('2D')} className={`px-3 md:px-4 py-1.5 rounded-full text-[8px] md:text-[9px] font-bold uppercase transition-all ${activeViewportMode === '2D' ? 'bg-white text-nova-black shadow-sm' : 'text-nova-gray'}`}><Eye size={12} /></button>
             <button onClick={() => setActiveViewportMode('3D')} className={`px-3 md:px-4 py-1.5 rounded-full text-[8px] md:text-[9px] font-bold uppercase transition-all ${activeViewportMode === '3D' ? 'bg-white text-nova-black shadow-sm' : 'text-nova-gray'}`}><Box size={12} /></button>
          </div>
          <div className="w-[1px] h-6 bg-nova-border/50" />
          <button onClick={handleClearWorkspace} className="p-2 md:p-2.5 rounded-full hover:bg-red-50 text-red-500 transition-colors"><FilePlus size={18} /></button>
          <button onClick={() => illustrationUrl && handleSaveToVault('render', illustrationUrl)} className={`hidden md:block p-2.5 rounded-full ${illustrationUrl ? 'hover:bg-nova-bg text-nova-accent' : 'text-nova-gray opacity-20 pointer-events-none'}`}><Database size={18} /></button>
          <button onClick={() => setShowAgent(true)} className="p-2 md:p-2.5 rounded-full hover:bg-nova-bg text-nova-accent"><Sparkles size={18} /></button>
          <div className="w-[1px] h-6 bg-nova-border/50" />
          <button onClick={() => { setRightPanelVisible(!rightPanelVisible); setLeftPanelVisible(false); }} className={`p-2 md:p-2.5 rounded-full ${rightPanelVisible ? 'bg-nova-black text-white shadow-md' : 'hover:bg-nova-bg text-nova-gray'}`}><SidebarIcon size={16} className="rotate-180" /></button>
        </div>

        {/* WORKSPACE - Scaling for Small Screens */}
        <div className="flex-grow relative flex items-center justify-center p-6 md:p-12 pb-24 md:pb-32 overflow-hidden">
             <motion.div 
               animate={{ scale: viewState.scale, x: viewState.x, y: viewState.y }} 
               transition={{ type: 'spring', damping: 35 }} 
               className={`relative w-full ${illustrationUrl && activeViewportMode === '3D' ? 'max-w-[700px]' : 'max-w-[500px]'} aspect-[3/4] bg-white paper-texture shadow-3xl flex flex-col p-6 md:p-10 border border-nova-border origin-center`}
             >
                <div className="flex justify-between items-start mb-4 md:mb-6 border-b border-nova-border/40 pb-4 md:pb-5 font-mono text-[7px] md:text-[8px] uppercase">
                   <div className="space-y-1">
                      <h1 className="text-[9px] md:text-[10px] font-bold text-nova-black tracking-tight italic uppercase">{config.maison}_TWIN</h1>
                      <p className="text-nova-gray/60">{config.type}</p>
                   </div>
                   <div className="flex items-center space-x-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${(isGenerating) ? 'bg-amber-400 animate-pulse' : illustrationUrl ? 'bg-emerald-500' : 'bg-nova-gray/30'}`}></span>
                      <span className="opacity-40 text-[7px] uppercase">{isGenerating ? 'SYNCING' : 'READY'}</span>
                   </div>
                </div>
                <div className="flex-grow relative flex items-center justify-center overflow-hidden rounded-sm bg-nova-bg/10 aspect-[3/4]">
                  <AnimatePresence>{isGenerating && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/85 backdrop-blur-md">
                      <RefreshCcw className="text-nova-accent animate-spin mb-4" size={28} />
                      <span className="text-[8px] font-mono uppercase tracking-[0.4em] text-nova-accent animate-pulse">Computing...</span>
                    </motion.div>
                  )}</AnimatePresence>
                  
                  {illustrationUrl ? (
                    <motion.img key={illustrationUrl} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} src={illustrationUrl} className="w-full h-full object-contain drop-shadow-2xl" />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 space-y-4">
                      <Box size={32} className="text-nova-gray/10" />
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-nova-gray/60 italic">Architectural Workspace Empty</p>
                    </div>
                  )}
                </div>

                <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 flex items-center gap-4 text-[7px] font-mono opacity-20 uppercase">
                  <span>Origin: {config.originCountry}</span>
                </div>
             </motion.div>
        </div>

        {/* TELEMETRY HUD - Relocated to avoid blocking the canvas */}
        <TelemetryHUD config={config} twinData={twinData} />

        {/* VIEWPORT CONTROLS */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center bg-white/95 backdrop-blur-xl border border-nova-border rounded-full px-4 md:px-6 py-2 shadow-2xl space-x-4 md:space-x-6">
             <div className="flex items-center space-x-2 md:space-x-3">
                <button onClick={() => setViewState(p=>({...p, scale: Math.max(0.5, p.scale-0.2)}))} className="p-1.5 hover:bg-nova-bg rounded-full text-nova-gray"><ZoomOut size={16} /></button>
                <span className="text-[9px] md:text-[10px] font-mono font-bold w-10 md:w-12 text-center">{(viewState.scale * 100).toFixed(0)}%</span>
                <button onClick={() => setViewState(p=>({...p, scale: Math.min(3, p.scale+0.2)}))} className="p-1.5 hover:bg-nova-bg rounded-full text-nova-gray"><ZoomIn size={16} /></button>
             </div>
             <div className="w-[1px] h-6 bg-nova-border/50" />
             <button onClick={() => setViewState({scale:1,x:0,y:0})} className="p-1.5 hover:bg-nova-bg rounded-full text-nova-gray"><Maximize2 size={16} /></button>
        </div>
      </main>

      {/* RIGHT SIDEBAR - Mobile Aware */}
      <AnimatePresence mode="popLayout">
        {rightPanelVisible && (
          <motion.aside 
            initial={{ x: 340 }} 
            animate={{ x: 0 }} 
            exit={{ x: 340 }} 
            className="fixed lg:relative top-0 right-0 w-full lg:w-[340px] h-full bg-white border-l border-nova-border flex flex-col z-[150] lg:z-[60] shadow-2xl shrink-0"
          >
            <div className="flex border-b border-nova-border h-16 shrink-0 bg-white relative">
              <button onClick={() => setRightPanelTab('vault')} className={`flex-1 text-[9px] font-bold uppercase tracking-[0.2em] transition-all flex flex-col items-center justify-center gap-1 ${rightPanelTab === 'vault' ? 'bg-nova-black text-white' : 'text-nova-gray hover:bg-nova-bg'}`}><Archive size={14} /> The Vault</button>
              <button onClick={() => setRightPanelTab('dpp')} className={`flex-1 text-[9px] font-bold uppercase tracking-[0.2em] transition-all flex flex-col items-center justify-center gap-1 ${rightPanelTab === 'dpp' ? 'bg-nova-black text-white' : 'text-nova-gray hover:bg-nova-bg'}`}><FileCode size={14} /> DPP Hub</button>
              
              {/* Mobile Close Button */}
              <button onClick={() => setRightPanelVisible(false)} className="lg:hidden absolute top-4 right-4 p-2 text-nova-black">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto custom-scrollbar p-6 md:p-8 space-y-10 pb-40">
              {rightPanelTab === 'vault' ? (
                <div className="space-y-6">
                  {vault.length === 0 ? (
                    <div className="text-center py-20 opacity-30 italic text-[9px] uppercase">Archive Empty</div>
                  ) : (
                    vault.map(item => (
                      <div key={item.id} className="group relative bg-white border border-nova-border hover:border-nova-black transition-all rounded-sm overflow-hidden shadow-sm">
                        <div className="aspect-[4/5] overflow-hidden relative">
                          <img src={item.url} className="w-full h-full object-cover" alt={item.name} />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-10">
                  <section className="bg-nova-bg/30 p-6 rounded-lg border border-nova-border/50">
                    <div className="flex items-center gap-3 mb-6"><ShieldCheck size={18} className="text-emerald-600" /><h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">Passport Hub</h3></div>
                    {twinData ? (
                      <div className="space-y-4">
                        <button className="w-full py-4 bg-nova-black text-white text-[9px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg">
                          <Download size={14} /> Export Tech Pack
                        </button>
                      </div>
                    ) : (
                      <div className="text-center py-10 opacity-30 text-[9px] uppercase italic">Simulation Required</div>
                    )}
                  </section>
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>{showAgent && <NovaAgent onClose={() => setShowAgent(false)} onGenerateRequest={() => handleGenerate()} />}</AnimatePresence>
    </div>
  );
};

export default Studio;