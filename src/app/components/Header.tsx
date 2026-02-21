"use client";
import { Layers, Sparkles } from 'lucide-react';

export default function Header() {
  const scrollToGenerator = () => {
    document.getElementById('generator-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-gray-100 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* --- MODERN LOGO START --- */}
        <div 
          className="group flex items-center gap-3 cursor-pointer select-none" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
           {/* Logo Icon with Gradient & Glow */}
           <div className="relative w-10 h-10 flex items-center justify-center">
             <div className="absolute inset-0 bg-blue-600 rounded-xl rotate-3 opacity-20 group-hover:rotate-6 transition-transform duration-300"></div>
             <div className="relative w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
               <Layers size={20} strokeWidth={2.5} />
             </div>
             {/* Tiny accent dot */}
             <div className="absolute -top-1 -right-1">
                <Sparkles size={12} className="text-yellow-400 fill-yellow-400 animate-pulse" />
             </div>
           </div>

           {/* Logo Text */}
           <div className="flex flex-col justify-center">
             <span className="font-bold text-xl tracking-tight text-gray-900 leading-none">
               CoverCraft
             </span>
             <span className="text-[10px] font-medium text-gray-500 uppercase tracking-widest leading-none mt-1">
               Studio
             </span>
           </div>
        </div>
        {/* --- MODERN LOGO END --- */}
        
        {/* Navigation - kept simple since no login needed */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <button onClick={scrollToGenerator} className="hover:text-blue-600 transition-colors">Editor</button>
            <a href="#about" className="hover:text-blue-600 transition-colors">How it works</a>
          </nav>

          <button 
            onClick={scrollToGenerator} 
            className="hidden sm:block bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            Create Cover
          </button>
        </div>
      </div>
    </header>
  );
}