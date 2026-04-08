
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, ExternalLink, X, Search, Wand2, RefreshCcw, Mic, MicOff, Brain, Zap, Volume2 } from 'lucide-react';
import { chatWithNovaAgent, AgentMessage } from '../services/aiAgentService';
import { GoogleGenAI, Modality } from '@google/genai';
import { playTTS } from '../services/geminiService';

interface NovaAgentProps {
  onClose: () => void;
  onGenerateRequest?: () => void;
}

// SDK-compliant encoding for PCM streams
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const NovaAgent: React.FC<NovaAgentProps> = ({ onClose, onGenerateRequest }) => {
  const [messages, setMessages] = useState<AgentMessage[]>([
    { 
      role: 'model', 
      text: "I am Nova. Shall we explore a minimalist structural form or a draped narrative?",
      options: ["Minimalist Form", "Draped Narrative"]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [mode, setMode] = useState<'think' | 'fast' | 'normal'>('normal');
  const [isLive, setIsLive] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const liveSessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef<number>(0);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = async (customInput?: string) => {
    const textToSend = (customInput || input).trim();
    if (!textToSend || isTyping) return;

    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setInput('');
    setIsTyping(true);

    const response = await chatWithNovaAgent(textToSend, messages, mode);
    setMessages(prev => [...prev, response]);
    setIsTyping(false);
    if (mode !== 'fast') playTTS(response.text);
  };

  const toggleLiveVoice = async () => {
    if (isLive) {
      liveSessionRef.current?.close();
      setIsLive(false);
      return;
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const outputNode = outputAudioContextRef.current.createGain();
    outputNode.connect(outputAudioContextRef.current.destination);

    const sessionPromise = ai.live.connect({
      // Corrected model to gemini-2.5-flash-native-audio-preview-12-2025 as per SDK requirements for native audio
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          setIsLive(true);
          const inputAudioContext = new AudioContext({ sampleRate: 16000 });
          const source = inputAudioContext.createMediaStreamSource(stream);
          const processor = inputAudioContext.createScriptProcessor(4096, 1, 1);
          processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const l = inputData.length;
            const int16 = new Int16Array(l);
            for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
            
            // CRITICAL: Must use .then() on sessionPromise to send data to the model
            sessionPromise.then(session => {
              session.sendRealtimeInput({ 
                media: { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' } 
              });
            });
          };
          source.connect(processor);
          processor.connect(inputAudioContext.destination);
        },
        onmessage: async (msg) => {
          const audioData = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (audioData && outputAudioContextRef.current) {
            const ctx = outputAudioContextRef.current;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            const audioBuffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(outputNode);
            source.addEventListener('ended', () => activeSourcesRef.current.delete(source));
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += audioBuffer.duration;
            activeSourcesRef.current.add(source);
          }
          if (msg.serverContent?.interrupted) {
            for (const source of activeSourcesRef.current) try { source.stop(); } catch (e) {}
            activeSourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onclose: () => setIsLive(false),
        onerror: () => setIsLive(false)
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
        },
        systemInstruction: "You are Nova, refined fashion AI agent."
      }
    });

    liveSessionRef.current = await sessionPromise;
  };

  return (
    <motion.div 
      initial={{ x: 450, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 450, opacity: 0 }}
      className="fixed top-0 right-0 bottom-0 w-full md:w-[450px] bg-white border-l border-nova-border flex flex-col z-[150] shadow-[-30px_0_80px_rgba(0,0,0,0.1)]"
    >
      <div className="p-8 border-b border-nova-border flex items-center justify-between bg-nova-bg/40">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-full bg-nova-black flex items-center justify-center text-nova-accent shadow-xl"><Sparkles size={18} /></div>
          <div><h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-nova-black">Nova Intelligence</h3></div>
        </div>
        <div className="flex items-center space-x-2">
          <button onClick={toggleLiveVoice} className={`p-2 rounded-full transition-all ${isLive ? 'bg-red-50 text-red-500' : 'hover:bg-nova-bg text-nova-gray'}`}>
            {isLive ? <Mic size={20} /> : <MicOff size={20} />}
          </button>
          <button onClick={onClose} className="p-2 hover:bg-nova-bg rounded-full text-nova-gray"><X size={20} /></button>
        </div>
      </div>

      <div className="px-8 py-4 border-b border-nova-border flex justify-around bg-white">
        <button onClick={() => setMode('fast')} className={`px-4 py-2 text-[8px] font-bold uppercase tracking-widest rounded-full transition-all ${mode === 'fast' ? 'bg-nova-black text-white' : 'text-nova-gray hover:bg-nova-bg'}`}><Zap size={10} /> Fast</button>
        <button onClick={() => setMode('normal')} className={`px-4 py-2 text-[8px] font-bold uppercase tracking-widest rounded-full transition-all ${mode === 'normal' ? 'bg-nova-black text-white' : 'text-nova-gray hover:bg-nova-bg'}`}><Sparkles size={10} /> Normal</button>
        <button onClick={() => setMode('think')} className={`px-4 py-2 text-[8px] font-bold uppercase tracking-widest rounded-full transition-all ${mode === 'think' ? 'bg-nova-black text-white shadow-lg' : 'text-nova-gray hover:bg-nova-bg'}`}><Brain size={10} /> Deep Think</button>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto p-8 space-y-12 scroll-smooth">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[95%] p-6 text-[13px] leading-relaxed font-light ${msg.role === 'user' ? 'bg-nova-black text-white rounded-2xl rounded-tr-none' : 'bg-nova-bg/30 border border-nova-border rounded-2xl rounded-tl-none paper-texture'}`}>
              {msg.text}
              {msg.role === 'model' && <button onClick={() => playTTS(msg.text)} className="ml-2 opacity-40 hover:opacity-100"><Volume2 size={12} /></button>}
            </div>
            {msg.sources && msg.sources.length > 0 && (
              <div className="mt-4 w-full space-y-2">
                {msg.sources.map((source, idx) => (
                  <a key={idx} href={source.uri} target="_blank" className="flex items-center justify-between p-3 bg-white border border-nova-border rounded-lg text-[10px] group shadow-sm">
                    <span className="font-bold">{source.title}</span>
                    <ExternalLink size={12} className="opacity-30 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-8 border-t border-nova-border bg-white shadow-[0_-20px_60px_rgba(0,0,0,0.04)]">
        <div className="relative">
          <textarea
            value={input} onChange={(e) => setInput(e.target.value)} disabled={isLive}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder={isLive ? "Speak now..." : "Discuss specific construction details..."}
            className="w-full bg-nova-bg/40 border border-nova-border p-5 text-xs focus:outline-none focus:border-nova-black min-h-[110px] rounded-2xl resize-none"
          />
          <button onClick={() => handleSend()} disabled={!input.trim() || isTyping || isLive} className="absolute right-4 bottom-4 p-3 bg-nova-black text-white rounded-xl hover:bg-nova-accent disabled:opacity-10 shadow-2xl"><Send size={18} /></button>
        </div>
      </div>
    </motion.div>
  );
};

export default NovaAgent;
