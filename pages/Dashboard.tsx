import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductionOrder } from '../types';
import { LogicGuard } from '../services/logicGuard';
import { SecurityService } from '../services/securityService';
import { 
  FileText, Filter, MoreHorizontal, ArrowUpRight, 
  TrendingUp, Clock, AlertTriangle, Search, Factory, ShieldCheck, Activity,
  Download, CheckCircle2, XCircle, ChevronRight
} from 'lucide-react';

const ORDERS: ProductionOrder[] = [
  { id: 'ORD-0921', client: 'Lagos Modernist', item: 'Structural Agbada', status: 'Production', date: 'Feb 24, 2025', priority: 'High' },
  { id: 'ORD-0922', client: 'Milan Collective', item: 'Linen Kaftan Set', status: 'Sampling', date: 'Feb 26, 2025', priority: 'Medium' },
  { id: 'ORD-0923', client: 'Bespoke Savile', item: 'Wool 3-Piece', status: 'Shipped', date: 'Feb 21, 2025', priority: 'Low' },
  { id: 'ORD-0924', client: 'Atelier Nova Ex', item: 'Evening Gown', status: 'Draft', date: 'Feb 29, 2025', priority: 'High' },
  { id: 'ORD-0925', client: 'Zenith Couture', item: 'Cotton Minimalist', status: 'Production', date: 'Feb 25, 2025', priority: 'Medium' },
];

const FactoryConnect: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [orderData, setOrderData] = useState(ORDERS);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleStatusUpdate = (orderId: string, nextStatus: any) => {
    if (!SecurityService.throttle(`update-status-${orderId}`)) {
      setError("Rate limit: Please wait.");
      setTimeout(() => setError(null), 3000);
      return;
    }

    const order = orderData.find(o => o.id === orderId);
    if (!order) return;

    if (!LogicGuard.isValidStatusTransition(order.status, nextStatus)) {
      setError(`Invalid Sequence Transition.`);
      setTimeout(() => setError(null), 3000);
      return;
    }

    const updatePayload = SecurityService.whitelist({ status: nextStatus }, ['status']);
    setOrderData(prev => prev.map(o => o.id === orderId ? { ...o, ...updatePayload } : o));
  };

  const filteredOrders = filter === 'All' ? orderData : orderData.filter(o => o.status === filter);

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 md:py-20 bg-white">
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] bg-red-50 border border-red-200 p-4 rounded-full flex items-center space-x-3 shadow-2xl"
          >
            <AlertTriangle className="text-red-500" size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-red-600">{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-3 mb-4">
            <Factory size={16} className="text-nova-accent" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-nova-accent">Production Interface</span>
          </div>
          <h1 className="font-serif text-4xl md:text-8xl tracking-tighter mb-6 md:mb-8 italic leading-tight">Sequencing <span className="not-italic">Nodes</span></h1>
          <p className="text-nova-gray font-light text-sm md:text-lg leading-relaxed max-w-xl">
            Live manufacturing telemetry. Synchronize your digital blueprints with global production nodes.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 w-full md:w-auto">
           <div className="relative w-full md:w-80">
              <input type="text" placeholder="Search Dossiers..." className="bg-nova-bg border border-nova-border px-12 py-4 text-[10px] font-bold uppercase tracking-widest w-full focus:outline-none focus:border-nova-black transition-all rounded-sm" />
              <Search size={14} className="absolute left-5 top-1/2 -translate-y-1/2 text-nova-gray" />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
        <div className="bg-nova-black text-white p-8 md:p-10 rounded-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20"><Activity size={60} /></div>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-8 block">Integrity</span>
          <div className="flex items-end space-x-4 mb-4">
            <h3 className="text-4xl md:text-5xl font-serif italic">99.8%</h3>
          </div>
          <p className="text-[10px] font-light opacity-60 uppercase tracking-widest">Calibration Verified</p>
        </div>
        
        <div className="border border-nova-border p-8 md:p-10 rounded-sm hover:shadow-2xl transition-all">
          <span className="text-[10px] font-bold uppercase tracking-widest text-nova-gray mb-8 block">Throughput</span>
          <div className="flex items-end space-x-4 mb-4">
            <h3 className="text-4xl md:text-5xl font-serif">142</h3>
            <span className="text-[10px] font-mono text-nova-accent mb-2 uppercase">Active</span>
          </div>
        </div>

        <div className="border border-nova-border p-8 md:p-10 rounded-sm bg-nova-bg/30">
          <span className="text-[10px] font-bold uppercase tracking-widest text-nova-gray mb-8 block">Health</span>
          <div className="space-y-4">
            {['Lagos Node', 'Milan Hub'].map(f => (
              <div key={f} className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest">{f}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[8px] font-mono uppercase">Optimal</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-nova-border shadow-2xl rounded-sm overflow-hidden">
        <div className="p-6 md:p-8 border-b border-nova-border flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-x-auto no-scrollbar">
           <div className="flex space-x-2">
              {['All', 'Production', 'Sampling'].map(t => (
                <button key={t} onClick={() => setFilter(t)} className={`px-4 md:px-6 py-2.5 md:py-3 text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${filter === t ? 'bg-nova-black text-white shadow-xl' : 'text-nova-gray hover:text-nova-black hover:bg-nova-bg'}`}>
                  {t}
                </button>
              ))}
           </div>
           <div className="flex items-center space-x-4 md:space-x-6">
             <button className="flex items-center space-x-2 px-6 py-3 bg-nova-bg border border-nova-border text-[10px] font-bold uppercase tracking-widest hover:border-nova-black">
                <Download size={14} />
                <span className="hidden md:inline">Bulk Export</span>
             </button>
           </div>
        </div>

        {/* SWIPE HINT ON MOBILE */}
        <div className="md:hidden flex items-center justify-center py-2 bg-nova-bg/50 border-b border-nova-border text-[8px] font-bold uppercase tracking-[0.3em] text-nova-gray">
          <ChevronRight size={10} className="animate-bounce-horizontal" /> Swipe to Explore Nodes
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-nova-bg/40 text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold text-nova-gray border-b border-nova-border">
                <th className="px-6 md:px-10 py-5 md:py-6">ID</th>
                <th className="px-6 md:px-10 py-5 md:py-6">Entity</th>
                <th className="px-6 md:px-10 py-5 md:py-6">Sequence</th>
                <th className="px-6 md:px-10 py-5 md:py-6">Priority</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-nova-border/50">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse"><td colSpan={5} className="px-10 py-8"><div className="h-4 bg-nova-bg w-full rounded-sm"></div></td></tr>
                  ))
                ) : (
                  filteredOrders.map((order, i) => (
                    <motion.tr key={order.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="group hover:bg-nova-bg/30 transition-colors">
                      <td className="px-6 md:px-10 py-6 md:py-8 font-mono text-[10px] md:text-[11px] text-nova-gray group-hover:text-nova-black">{order.id}</td>
                      <td className="px-6 md:px-10 py-6 md:py-8">
                        <span className="text-xs md:text-sm font-bold block mb-1">{order.client}</span>
                        <span className="text-[9px] md:text-[10px] text-nova-gray font-mono uppercase tracking-widest">{order.item}</span>
                      </td>
                      <td className="px-6 md:px-10 py-6 md:py-8">
                        <div className="flex items-center">
                           <span className={`inline-flex items-center px-3 md:px-4 py-1.5 text-[8px] md:text-[9px] font-bold uppercase tracking-widest rounded-full ${
                            order.status === 'Production' ? 'bg-amber-100 text-amber-700' :
                            order.status === 'Sampling' ? 'bg-blue-100 text-blue-700' :
                            'bg-emerald-100 text-emerald-700'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 md:px-10 py-6 md:py-8">
                        <span className={`text-[9px] font-bold uppercase tracking-[0.2em] ${order.priority === 'High' ? 'text-red-500' : 'text-nova-gray'}`}>
                          {order.priority}
                        </span>
                      </td>
                      <td className="px-6 md:px-10 py-6 md:py-8 text-right">
                        <div className="flex justify-end items-center space-x-2">
                          <button className="px-4 py-2 bg-nova-black text-white text-[9px] font-bold uppercase tracking-widest hover:bg-nova-accent transition-all rounded-sm">
                            Manage
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FactoryConnect;