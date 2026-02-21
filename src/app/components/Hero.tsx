"use client";
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollToGenerator = () => {
    document.getElementById("generator-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      
      {/* Background Decor: Subtle gradient blobs to add depth */}
      <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-indigo-50/50 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl opacity-60 -translate-x-1/3 translate-y-1/4"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* --- LEFT SIDE: TEXT CONTENT --- */}
          <div className="flex flex-col items-start max-w-2xl animate-fade-in-up">
            
            {/* "New Feature" Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600"></span>
              v2.0 is now live
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Design covers that <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">
                stand out.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              Stop struggling with complex design tools. Generate professional backgrounds for social media, blogs, and presentations in seconds.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={scrollToGenerator}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 bg-slate-900 rounded-full hover:bg-slate-800 hover:shadow-lg hover:-translate-y-1 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
              >
                Start Designing Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 transition-all duration-200 bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-200"
              >
                <Sparkles className="mr-2 w-5 h-5 text-indigo-500" />
                View Examples
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 pt-8 border-t border-slate-200 w-full">
              <p className="text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">Trusted by creators</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>No account required</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>100% Free & Open Source</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>High-res export</span>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: VISUAL IMAGE --- */}
          <div className="relative lg:h-[600px] flex items-center justify-center perspective-1000">
            {/* The decorative blur behind the image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-500/20 blur-[100px] rounded-full -z-10"></div>
            
            {/* The Main Image Card - Tilted 3D Effect */}
            <div className="relative w-full max-w-lg transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-all duration-700 ease-out group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-200"></div>
              
              {/* This is the actual image container */}
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
                {/* Browser-like Header */}
                <div className="h-8 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400/80"></div>
                </div>
                
                {/* The "Cover" Image Preview */}
                <img 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                  alt="Abstract modern gradient cover design" 
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                
                {/* Floating "Success" Badge overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-white/50 shadow-lg flex items-center gap-4 animate-bounce-slow">
                   <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                     <CheckCircle size={20} />
                   </div>
                   <div>
                     <p className="text-sm font-bold text-slate-800">Cover Generated!</p>
                     <p className="text-xs text-slate-500">Ready for download • 2.4MB PNG</p>
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}