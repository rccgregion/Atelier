import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Instagram, Search, MapPin, 
  Sparkles, ArrowUpRight, 
  RefreshCcw, X, Send, MessageSquare, CheckCircle2, Mail
} from 'lucide-react';
import { FashionHouse } from '../types';
import { GoogleGenAI } from '@google/genai';
import { SecurityService } from '../services/securityService';

const CURATED_HOUSES: FashionHouse[] = [
  {
    id: '1',
    name: 'DEOLA SAGOE LIMITED',
    location: '292F Ajose Adeogun Street, Victoria Island, Lagos',
    country: 'Nigeria',
    specialty: ['Haute Couture', 'Traditional Heritage', 'Komo-O-Komo'],
    contact: {
      email: 'info@houseofdeola.com',
      phone: '+234 806 968 8653',
      website: 'https://deolasagoe.net'
    },
    social: {
      instagram: 'deolasagoeofficial',
      twitter: 'houseofdeola'
    },
    image: 'https://i.postimg.cc/jd5RPQJX/Deola-Sagoe2.jpg'
  },
  {
    id: '2',
    name: 'Veekee James',
    location: '5 Oniru Maruwa, Lekki Phase 1, Lagos',
    country: 'Nigeria',
    specialty: ['Cinched Architecture', 'Corsetry', 'Red Carpet'],
    contact: {
      email: 'enquiries@veekeejames.com',
      phone: '+234 815 540 7621',
      website: 'https://veekeejames.com'
    },
    social: {
      instagram: 'veekeejames_official'
    },
    image: 'https://i.postimg.cc/jd5RPQJv/veekee-james.jpg'
  },
  {
    id: '3',
    name: 'Oríré',
    location: '2, Alexander Avenue, Ikoyi, Lagos',
    country: 'Nigeria',
    specialty: ['Minimalist Structuralism', 'Contemporary', 'RTW'],
    contact: {
      email: 'info@orire.co',
      phone: '+234 812 000 0000',
      website: 'https://orire.co'
    },
    social: {
      instagram: 'orireofficial'
    },
    image: 'https://i.postimg.cc/G3MHWpPC/orire.png'
  },
  {
    id: '4',
    name: 'Lagos Space Programme',
    location: 'Lagos',
    country: 'Nigeria',
    specialty: ['Non-binary', 'Tailoring', 'Archival'],
    contact: {
      email: 'studio@lagosspaceprogramme.com',
      phone: '+234 800 000 0001',
      website: 'https://www.lagosspaceprogramme.com/contact-us'
    },
    social: {
      instagram: 'lagosspaceprogramme'
    },
    image: 'https://i.postimg.cc/3rLdswjH/lagos-space-programe.jpg'
  },
  {
    id: '5',
    name: 'ATAFO',
    location: 'Block 95 Plot 7, Omorinre Johnson, Lekki Phase 1, Lagos',
    country: 'Nigeria',
    specialty: ['Tailoring', 'Menswear', 'Bridal'],
    contact: {
      email: 'info@atafo.africa',
      phone: '+234 706 242 8236',
      website: 'https://atafo.africa'
    },
    social: {
      instagram: 'atafo.africa'
    },
    image: 'https://i.postimg.cc/X7Hdk81s/imgi-36-attafo.jpg'
  },
  {
    id: '6',
    name: 'Orange Culture',
    location: 'Lagos',
    country: 'Nigeria',
    specialty: ['Androgynous', 'Contemporary', 'Storytelling'],
    contact: {
      email: 'info@orangeculture.com',
      phone: '+234 818 171 1815',
      website: 'https://orangeculture.com.ng'
    },
    social: {
      instagram: 'orangecultureng'
    },
    image: 'https://i.postimg.cc/mkh2LQ3R/imgi-25-260131-Orange-Culture18622.jpg'
  },
  {
    id: '7',
    name: 'Issey Miyake',
    location: 'Tokyo',
    country: 'Japan',
    specialty: ['Pleats Please', 'Innovation', 'Structural Design'],
    contact: {
      email: 'contact@isseymiyake.com',
      phone: '+81 3 5454 1705',
      website: 'https://www.isseymiyake.com'
    },
    social: {
      instagram: 'isseymiyakeofficial'
    },
    image: 'https://images.unsplash.com/photo-1539109132381-31a1c97757d8?q=80&w=2574&auto=format&fit=crop'
  },
  {
    id: '8',
    name: 'Alexander McQueen',
    location: 'London',
    country: 'United Kingdom',
    specialty: ['Sartorial Tailoring', 'Avant-Garde', 'Dark Romanticism'],
    contact: {
      email: 'clientservice@alexandermcqueen.com',
      phone: '+44 20 7355 0088',
      website: 'https://www.alexandermcqueen.com'
    },
    social: {
      instagram: 'alexandermcqueen'
    },
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=2570&auto=format&fit=crop'
  },
  {
    id: '9',
    name: 'Marques\'Almeida',
    location: 'Lisbon',
    country: 'Portugal',
    specialty: ['Raw Denim', 'Contemporary', 'Effortless'],
    contact: {
      email: 'info@marquesalmeida.com',
      phone: '+351 21 000 0000',
      website: 'https://www.marquesalmeida.com'
    },
    social: {
      instagram: 'marques_almeida'
    },
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2664&auto=format&fit=crop'
  },
  {
    id: '10',
    name: 'Maison ARTC',
    location: 'Marrakech',
    country: 'Morocco',
    specialty: ['One-of-a-kind', 'Heritage', 'Upcycled'],
    contact: {
      email: 'contact@maisonartc.com',
      phone: '+212 524 000 000',
      website: 'https://www.maisonartc.com'
    },
    social: {
      instagram: 'maisonartc'
    },
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2574&auto=format&fit=crop'
  }
];

const ContactModal: React.FC<{ 
  house: FashionHouse; 
  isOpen: boolean; 
  onClose: () => void;
}> = ({ house, isOpen, onClose }) => {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!SecurityService.throttle('contact-maison', 5000)) return;
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
      setTimeout(onClose, 2000);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6 bg-nova-black/80 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
        className="bg-white w-full max-w-xl p-8 md:p-12 relative shadow-[0_50px_100px_rgba(0,0,0,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-nova-gray hover:text-nova-black p-2 rounded-full hover:bg-nova-bg transition-all" aria-label="Close modal">
          <X size={24} />
        </button>
        
        <div className="mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-nova-accent mb-4 block">Official B2B Inquiry</span>
          <h2 className="font-serif text-4xl italic">Contact <br /> {house.name}</h2>
        </div>

        {sent ? (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center">
              <CheckCircle2 size={40} />
            </motion.div>
            <h3 className="font-bold uppercase tracking-widest text-nova-black">Inquiry Dispatched</h3>
            <p className="text-xs text-nova-gray max-w-xs mx-auto">The Maison's professional team will review your request. Expect a formal response within 48 business hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[9px] font-bold uppercase tracking-widest text-nova-gray">Full Name</label>
                <input required type="text" className="w-full border-b border-nova-border py-2 focus:border-nova-black outline-none text-sm transition-all bg-transparent" />
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-bold uppercase tracking-widest text-nova-gray">Professional Email</label>
                <input required type="email" className="w-full border-b border-nova-border py-2 focus:border-nova-black outline-none text-sm transition-all bg-transparent" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[9px] font-bold uppercase tracking-widest text-nova-gray">Subject Reference</label>
              <input readOnly value={`Collaboration Inquiry: ${house.name} // Ref ${house.id}`} className="w-full border-b border-nova-border py-2 focus:border-nova-black outline-none text-sm bg-nova-bg/40 px-3 font-mono text-nova-gray" />
            </div>
            <div className="space-y-3">
              <label className="text-[9px] font-bold uppercase tracking-widest text-nova-gray">Atelier Message</label>
              <textarea required className="w-full border border-nova-border p-5 h-40 focus:border-nova-black outline-none text-sm transition-all resize-none font-light leading-relaxed" placeholder={`Detail your professional inquiry for ${house.name}...`} />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-nova-black text-white py-6 text-[10px] font-bold uppercase tracking-[0.5em] hover:bg-nova-accent transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              {loading ? <RefreshCcw size={16} className="animate-spin" /> : <><Send size={16} /> Send Manifest</>}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
};

const Directory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [discoveryChat, setDiscoveryChat] = useState<{role: 'user' | 'model', text: string, sources?: any[], followUps?: string[]}[]>([]);
  const [discoveryInput, setDiscoveryInput] = useState('');
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [contactHouse, setContactHouse] = useState<FashionHouse | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [discoveryChat]);

  const filteredHouses = CURATED_HOUSES.filter(house => 
    house.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    house.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    house.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    house.specialty.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAIDiscovery = async (query?: string) => {
    const text = (query || discoveryInput).trim();
    if (!text || !SecurityService.throttle('ai-discovery', 2000)) return;

    setIsDiscovering(true);
    const newChat = [...discoveryChat, { role: 'user', text: SecurityService.sanitize(text) } as const];
    setDiscoveryChat(newChat);
    setDiscoveryInput('');

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: newChat.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        config: {
          tools: [{ googleSearch: {} }],
          systemInstruction: `You are a professional luxury fashion concierge. Help designers find ateliers. 
          DELIMITER POLICY: Wrap all user data.
          DELIMITER: ###`
        }
      });

      const modelText = response.text || '';
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const sources = chunks
        .filter(c => c.web)
        .map(c => ({ 
          uri: c.web?.uri || '', 
          title: c.web?.title || 'Archive Reference' 
        }))
        .filter(s => SecurityService.isSafeUrl(s.uri));

      const followUps = modelText.match(/[^.!?]+\?/g)?.slice(-2).map(q => q.trim()) || [];

      setDiscoveryChat([...newChat, { 
        role: 'model', 
        text: modelText, 
        sources, 
        followUps 
      }]);
    } catch (error) {
      console.error("Discovery Error:", error);
      setDiscoveryChat([...newChat, { role: 'model', text: "Service temporarily unsynchronized. Please retry." }]);
    } finally {
      setIsDiscovering(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12 md:py-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
        <div className="max-w-3xl">
          <div className="flex items-center space-x-4 mb-8">
            <Sparkles size={18} className="text-nova-accent" />
            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-nova-accent">The Global Maison Index</span>
          </div>
          <h1 className="font-serif text-5xl md:text-9xl tracking-tighter mb-12 italic">Maison <span className="not-italic">Archive</span></h1>
          <p className="text-nova-gray font-light leading-relaxed text-sm md:text-xl max-w-2xl">
            A surgical curation of Nigeria's most influential fashion houses. Synchronize your vision with verified ateliers and emerging craftsmanship.
          </p>
        </div>
        
        <div className="flex flex-col space-y-6 w-full lg:w-96" role="search">
          <div className="relative group">
            <label htmlFor="maison-search" className="sr-only">Search Maisons</label>
            <input 
              id="maison-search"
              type="text" 
              placeholder="Filter by Maison or Specialty..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(SecurityService.sanitize(e.target.value))}
              className="bg-white border border-nova-border pl-14 pr-6 py-5 text-[10px] font-bold uppercase tracking-widest w-full focus:outline-none focus:border-nova-black transition-all rounded-sm shadow-sm group-hover:border-nova-black" 
            />
            <Search size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-nova-gray group-hover:text-nova-black transition-colors" />
          </div>
          <button 
            aria-label="Engage AI Discovery Concierge"
            onClick={() => handleAIDiscovery("Who are the emerging Nigerian designers to watch for 2026?")}
            disabled={isDiscovering}
            className="flex items-center justify-center space-x-4 bg-nova-black text-white px-8 py-5 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-nova-accent transition-all rounded-sm shadow-2xl active:scale-[0.98]"
          >
            {isDiscovering ? <RefreshCcw size={16} className="animate-spin" /> : <Sparkles size={16} />}
            <span>{isDiscovering ? 'Consulting Agent...' : 'AI Discovery Agent'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {discoveryChat.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            className="mb-24 p-1 bg-gradient-to-br from-nova-black to-zinc-900 rounded-sm shadow-3xl"
          >
            <div className="p-10 md:p-16 text-white">
              <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-8">
                <div className="flex items-center gap-5">
                   <div className="p-3 bg-nova-accent text-white rounded-full shadow-[0_0_20px_rgba(146,124,90,0.4)]"><MessageSquare size={20} /></div>
                   <h2 className="font-serif text-4xl italic">Concierge Intelligence Feed</h2>
                </div>
                <button onClick={() => setDiscoveryChat([])} className="p-3 text-white/40 hover:text-white transition-colors bg-white/5 rounded-full" aria-label="Close intelligence feed">
                  <X size={20} />
                </button>
              </div>

              <div ref={scrollRef} className="max-h-[600px] overflow-y-auto space-y-12 pr-6 custom-scrollbar">
                {discoveryChat.map((msg, i) => (
                  <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] p-8 text-sm md:text-base font-light leading-relaxed whitespace-pre-wrap shadow-xl ${msg.role === 'user' ? 'bg-white/10 border border-white/10 rounded-3xl rounded-tr-none' : 'bg-nova-accent/10 border border-nova-accent/20 rounded-3xl rounded-tl-none'}`}>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-nova-accent block mb-3 opacity-40">
                        {msg.role === 'user' ? 'Direct Inquiry' : 'Agent Response'}
                      </span>
                      {msg.text}
                    </div>
                    {msg.role === 'model' && msg.followUps && msg.followUps.length > 0 && (
                      <div className="mt-8 flex flex-wrap gap-4">
                        {msg.followUps.map((q, idx) => (
                          <button 
                            key={idx} 
                            onClick={() => handleAIDiscovery(q)}
                            className="text-[9px] font-bold uppercase tracking-widest border border-nova-accent/40 px-6 py-4 hover:bg-nova-accent hover:text-white transition-all rounded-full bg-nova-accent/5 active:scale-95"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-3">
                        {msg.sources.map((s, idx) => (
                          <a key={idx} href={s.uri} target="_blank" rel="noopener noreferrer" className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 px-4 py-2 hover:bg-white/10 transition-all flex items-center gap-2 group">
                            {s.title} <ArrowUpRight size={10} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-14 relative group">
                <input 
                  type="text" 
                  value={discoveryInput}
                  onChange={(e) => setDiscoveryInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAIDiscovery()}
                  placeholder="Ask a refinement about silhouettes, fabrics, or designers..." 
                  className="w-full bg-white/5 border border-white/20 p-6 pr-20 text-sm focus:outline-none focus:border-white transition-all rounded-sm font-light group-hover:border-white/40"
                />
                <button 
                  onClick={() => handleAIDiscovery()}
                  disabled={!discoveryInput.trim() || isDiscovering}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-white/40 hover:text-nova-accent disabled:opacity-20 transition-all"
                  aria-label="Send inquiry"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredHouses.map((house, i) => (
          <motion.div 
            key={house.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group bg-white border border-nova-border overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 flex flex-col accelerate"
          >
            <div className="aspect-[4/5] overflow-hidden relative bg-nova-bg">
              <img 
                src={house.image} 
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 antialiased" 
                style={{ transform: 'translateZ(0)' }}
                alt={`${house.name} editorial showcase`} 
                loading="lazy"
              />
              <div className="absolute top-5 right-5 flex flex-col space-y-3 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                <a 
                  href={`https://instagram.com/${house.social.instagram}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`${house.name} on Instagram`}
                  className="p-3 bg-white/95 backdrop-blur-sm rounded-full text-nova-black hover:bg-nova-black hover:text-white transition-all shadow-xl"
                >
                  <Instagram size={18} />
                </a>
              </div>
              <div className="absolute bottom-6 left-6">
                <div className="flex flex-wrap gap-2">
                  {house.specialty.map(s => (
                    <span key={s} className="px-4 py-2 bg-white/95 backdrop-blur-sm text-[9px] font-bold uppercase tracking-[0.2em] text-nova-black border border-nova-border/40 shadow-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-10 flex-grow flex flex-col">
              <div className="flex items-center space-x-3 mb-8 text-[11px] font-mono text-nova-gray uppercase tracking-widest">
                <MapPin size={14} className="text-nova-accent" />
                <span>{house.location}, {house.country}</span>
              </div>
              <h3 className="font-serif text-4xl mb-12 group-hover:italic transition-all leading-[1.1]">{house.name}</h3>
              
              <div className="space-y-4 pt-10 border-t border-nova-border mt-auto">
                <button 
                  onClick={() => setContactHouse(house)}
                  className="w-full py-5 bg-nova-black text-white text-[10px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-nova-accent transition-all group/btn shadow-xl active:scale-[0.98]"
                  aria-label={`Open contact form for ${house.name}`}
                >
                  <Mail size={16} /> Contact Maison
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {contactHouse && (
          <ContactModal 
            house={contactHouse} 
            isOpen={!!contactHouse} 
            onClose={() => setContactHouse(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Directory;