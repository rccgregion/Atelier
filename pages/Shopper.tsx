
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Sparkles, X, Shield, User, Zap, Brain, Globe, 
  ShieldCheck, Lock, Unlock, Activity, RefreshCcw, Camera, 
  ImageIcon, Scan, ArrowUpRight, CheckCircle2, Layout, 
  Filter, Crosshair, MapPin, Wind, Heart
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { SecurityService } from '../services/securityService';

interface StyleAudit {
  silhouette: string;
  palette: string[];
  vibe: string;
  recommendation: string;
  retailMatch?: { name: string; brand: string; price: string; link: string };
}

interface ShopperMessage {
  role: 'user' | 'model';
  text: string;
  domain?: string;
  image?: string;
  audit?: StyleAudit;
}

const DOMAINS = [
  "Identity & Brand Architecture",
  "Strategic Wardrobe Foresight",
  "Cultural Intelligence",
  "Designer Access Management",
  "Asset Governance",
  "Optics Coordination",
  "NDA Compliance Oversight"
];

const Shopper: React.FC = () => {
  const [messages, setMessages] = useState<ShopperMessage[]>([
    { 
      role: 'model', 
      text: "I am your Image Architect. I don't just find clothes; I engineer your public narrative. Upload a photo of yourself or a vision to begin the audit." 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [confidentialMode, setConfidentialMode] = useState(true);
  const [activeProtocol, setActiveProtocol] = useState('Default');
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping, isAnalyzing]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = SecurityService.validateImageFile(file);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Image = event.target?.result as string;
      await handleSend(undefined, base64Image);
    };
    reader.readAsDataURL(file);
  };

  const handleSend = async (customText?: string, imageBase64?: string) => {
    const textContent = (customText || input).trim();
    if (!textContent && !imageBase64) return;
    if (isTyping || isAnalyzing) return;

    const userMsg: ShopperMessage = { 
      role: 'user', 
      text: textContent || "Commence identity audit on this visual reference.",
      image: imageBase64 
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    if (imageBase64) setIsAnalyzing(true);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const parts: any[] = [];
    if (imageBase64) {
      parts.push({
        inlineData: {
          data: imageBase64.split(',')[1],
          mimeType: 'image/png'
        }
      });
    }
    parts.push({ 
      text: `PROTOCOL: ${activeProtocol}. 
      CONTENT: ${textContent || "Analyze this image and suggest 1-3 luxury retail pieces that elevate this look."}` 
    });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are the Master Image Architect. Your role is to REPLACE a human personal shopper for elite clients.
          DUTY: Analyze user's current identity (from photo) and recommend architectural improvements.
          MANDATORY: Return valid JSON with "text", "domain", and an optional "audit" object.
          AUDIT OBJECT: { "silhouette": string, "palette": string[], "vibe": string, "recommendation": string, "retailMatch": { "name": string, "brand": string, "price": string, "link": string } }
          RETAIL MATCH: Use high-end brands (Farfetch, SSENSE, Net-a-Porter, etc.).`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              domain: { type: Type.STRING },
              audit: {
                type: Type.OBJECT,
                properties: {
                  silhouette: { type: Type.STRING },
                  palette: { type: Type.ARRAY, items: { type: Type.STRING } },
                  vibe: { type: Type.STRING },
                  recommendation: { type: Type.STRING },
                  retailMatch: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      brand: { type: Type.STRING },
                      price: { type: Type.STRING },
                      link: { type: Type.STRING }
                    }
                  }
                }
              }
            },
            required: ["text", "domain"]
          }
        },
        contents: [
          ...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
          { role: 'user', parts }
        ]
      });

      const parsed = JSON.parse(response.text);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: parsed.text, 
        domain: parsed.domain, 
        audit: parsed.audit 
      }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: "Operational link interrupted. Secure protocol re-syncing." }]);
    } finally {
      setIsTyping(false);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex-grow flex h-full bg-nova-black text-white relative overflow-hidden">
      {/* Editorial Background Layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-1/4 -left-1/4 w-full h-full bg-nova-accent/20 blur-[180px] rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-white/5 rounded-full scale-110" />
      </div>

      {/* Sidebar: Tactical Information */}
      <aside className="w-[340px] border-r border-white/10 p-10 flex flex-col z-10 hidden lg:flex bg-nova-black/40 backdrop-blur-xl">
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck className="text-nova-accent" size={18} />
            <h2 className="text-[11px] font-bold uppercase tracking-[0.4em]">Vault_Active</h2>
          </div>
          <p className="text-[10px] text-nova-gray font-light leading-relaxed uppercase tracking-widest">Confidential Image Architecture Session #0021-X</p>
        </div>

        <nav className="flex-grow space-y-12">
          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.5em] text-nova-gray mb-6 block">Strategy Domain</label>
            <div className="space-y-4">
              {DOMAINS.map(d => (
                <div key={d} className="flex items-center gap-4 text-[10px] font-bold text-white/40 hover:text-white transition-all cursor-pointer group">
                  <div className="w-1.5 h-[1px] bg-nova-accent opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  {d}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.5em] text-nova-gray mb-6 block">Legacy Protocol</label>
            <div className="grid grid-cols-1 gap-2">
              {['Identity Reinvention', 'Diplomatic Cycle', 'Performance Prep', 'Royal Protocol'].map(p => (
                <button 
                  key={p} 
                  onClick={() => setActiveProtocol(p)}
                  className={`text-left px-4 py-3 text-[9px] font-bold uppercase tracking-widest border transition-all ${activeProtocol === p ? 'bg-nova-accent border-nova-accent text-white' : 'border-white/10 text-nova-gray hover:border-white/30'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="mt-auto pt-10 border-t border-white/10">
           <button onClick={() => setConfidentialMode(!confidentialMode)} className={`w-full p-5 border flex items-center justify-between transition-all group ${confidentialMode ? 'border-nova-accent bg-nova-accent/5' : 'border-white/10'}`}>
              <div className="flex flex-col items-start">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-white">Confidentiality</span>
                 <span className="text-[8px] text-nova-gray uppercase tracking-tighter">{confidentialMode ? 'Zero-Retention Active' : 'Session Recording'}</span>
              </div>
              {confidentialMode ? <Lock className="text-nova-accent" size={16} /> : <Unlock className="text-nova-gray" size={16} />}
           </button>
        </div>
      </aside>

      <main className="flex-grow flex flex-col z-10 relative">
        <header className="px-10 py-8 border-b border-white/10 flex items-center justify-between bg-nova-black/20 backdrop-blur-sm">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <Brain size={24} className="text-nova-black" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-nova-accent border-2 border-nova-black rounded-full flex items-center justify-center">
                <Activity size={10} className="text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-serif italic tracking-tight">Image Architect</h1>
              <div className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.3em] opacity-40">
                <span>Personal Image Intelligence</span>
                <span className="w-1 h-1 bg-white rounded-full" />
                <span>v5.2.0_CONCIERGE</span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-[10px] font-mono opacity-50 uppercase tracking-widest">
            <div className="flex items-center gap-2"><MapPin size={12} /> <span>Lagos Archive</span></div>
            <div className="flex items-center gap-2"><Wind size={12} /> <span>32°C // 62% RH</span></div>
          </div>
        </header>

        <div ref={scrollRef} className="flex-grow overflow-y-auto px-10 py-12 space-y-16 custom-scrollbar relative">
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-nova-black/60 backdrop-blur-md"
              >
                <div className="relative mb-8">
                  <div className="w-40 h-40 border-[0.5px] border-nova-accent/40 rounded-full animate-[spin_10s_linear_infinite]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Crosshair className="text-nova-accent animate-pulse" size={56} />
                  </div>
                </div>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.8em] text-nova-accent mb-3">Surgical Style Audit</h3>
                <p className="text-[9px] text-nova-gray uppercase tracking-widest max-w-[200px] text-center leading-relaxed">Mapping silhouette DNA to global luxury benchmarks...</p>
              </motion.div>
            )}
          </AnimatePresence>

          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-3xl w-full flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                {msg.domain && <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-nova-accent mb-4">{msg.domain}</span>}
                
                <div className={`w-full group relative overflow-hidden transition-all duration-700 ${msg.role === 'user' ? 'bg-white text-nova-black rounded-sm' : 'bg-white/5 border border-white/10 rounded-sm'}`}>
                  {msg.image && (
                    <div className="w-full aspect-video overflow-hidden border-b border-white/10 bg-nova-black">
                      <img src={msg.image} alt="Visual Ref" className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000" />
                      <div className="absolute top-6 left-6 px-3 py-1.5 bg-nova-accent text-white text-[8px] font-bold uppercase tracking-[0.4em] shadow-2xl flex items-center gap-2">
                         <Scan size={10} /> Reference DNA Captured
                      </div>
                    </div>
                  )}

                  <div className="p-10">
                    <div className="text-sm md:text-base font-light leading-relaxed whitespace-pre-wrap mb-8">
                      {msg.text}
                    </div>

                    {msg.audit && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-12 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-8">
                          <div>
                            <label className="text-[8px] font-bold uppercase tracking-[0.4em] text-nova-gray block mb-3">Detected Silhouette</label>
                            <p className="text-xs font-bold uppercase tracking-widest">{msg.audit.silhouette}</p>
                          </div>
                          <div>
                            <label className="text-[8px] font-bold uppercase tracking-[0.4em] text-nova-gray block mb-3">Chromatographic DNA</label>
                            <div className="flex gap-2">
                              {msg.audit.palette?.map(c => (
                                <div key={c} className="w-6 h-6 border border-white/10 shadow-xl" style={{ backgroundColor: c }} title={c} />
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="text-[8px] font-bold uppercase tracking-[0.4em] text-nova-gray block mb-3">Vibe Logic</label>
                            <p className="text-xs italic text-nova-accent">{msg.audit.vibe}</p>
                          </div>
                        </div>

                        <div className="bg-white/5 p-8 border border-white/10 rounded-sm space-y-6">
                           <div className="flex items-center gap-3">
                              <Heart className="text-nova-accent" size={14} />
                              <span className="text-[9px] font-bold uppercase tracking-[0.4em]">Strategic Acquisition</span>
                           </div>
                           <p className="text-[11px] font-light leading-relaxed opacity-70">{msg.audit.recommendation}</p>
                           {msg.audit.retailMatch && (
                             <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-end">
                                <div>
                                   <p className="text-[10px] font-bold uppercase tracking-widest mb-1">{msg.audit.retailMatch.name}</p>
                                   <p className="text-[8px] text-nova-gray uppercase tracking-widest">{msg.audit.retailMatch.brand} // {msg.audit.retailMatch.price}</p>
                                </div>
                                <a href={msg.audit.retailMatch.link} target="_blank" className="p-3 bg-white text-nova-black hover:bg-nova-accent hover:text-white transition-all">
                                   <ArrowUpRight size={14} />
                                </a>
                             </div>
                           )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && !isAnalyzing && (
            <div className="flex justify-start">
               <div className="bg-white/5 border border-white/10 p-6 rounded-sm flex gap-2">
                 <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-nova-accent rounded-full" />
                 <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-nova-accent rounded-full" />
                 <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-nova-accent rounded-full" />
               </div>
            </div>
          )}
        </div>

        <div className="p-10 border-t border-white/10 bg-nova-black/80 backdrop-blur-md">
           <div className="max-w-4xl mx-auto flex flex-col gap-6">
              <div className="flex gap-4">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 flex items-center justify-center gap-4 bg-white/5 border border-white/10 py-5 text-nova-gray hover:text-white hover:border-white/20 hover:bg-white/10 transition-all rounded-sm group"
                >
                  <ImageIcon size={18} className="group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Vision Sync</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-4 bg-white/5 border border-white/10 py-5 text-nova-gray hover:text-white hover:border-white/20 hover:bg-white/10 transition-all rounded-sm group">
                  <Layout size={18} className="group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Lookbook Mode</span>
                </button>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
              </div>

              <div className="relative group">
                <textarea 
                  value={input} 
                  onChange={(e) => setInput(e.target.value)} 
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())} 
                  placeholder="Input strategy request or detail upcoming occasion context..." 
                  className="w-full bg-white/5 border border-white/10 p-8 pr-24 text-sm font-light focus:border-nova-accent outline-none min-h-[140px] rounded-sm resize-none transition-all group-hover:border-white/20" 
                />
                <button 
                  onClick={() => handleSend()} 
                  disabled={(!input.trim()) || isTyping || isAnalyzing} 
                  className="absolute right-6 bottom-6 p-5 bg-nova-accent text-white rounded-sm hover:brightness-110 transition-all disabled:opacity-20 shadow-2xl active:scale-[0.98]"
                >
                  <Send size={20} />
                </button>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default Shopper;
