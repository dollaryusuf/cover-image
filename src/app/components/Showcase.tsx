"use client";
import { ArrowUpRight } from "lucide-react";

const examples = [
  {
    title: "The Minimalist",
    category: "Blog Post",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2670&auto=format&fit=crop",
    color: "from-slate-900 to-slate-700"
  },
  {
    title: "Neon Gradient",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop",
    color: "from-purple-600 to-blue-600"
  },
  {
    title: "Tech Tutorial",
    category: "YouTube Thumbnail",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2670&auto=format&fit=crop",
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Abstract Art",
    category: "Podcast Cover",
    image: "https://images.unsplash.com/photo-1614850523060-8da1d56ae167?q=80&w=2670&auto=format&fit=crop",
    color: "from-orange-500 to-pink-500"
  }
];

export default function Showcase() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">
              Crafted with precision.
            </h2>
            <p className="text-lg text-slate-600">
              Explore designs created by our community. From simple blog headers to complex social media assets.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 hover:translate-x-1 transition-all">
            View all templates <ArrowUpRight size={18} />
          </button>
        </div>

        {/* The Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {examples.map((item, index) => (
            <div 
              key={index} 
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image Background */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Dark Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

              {/* Hover Overlay Color (Subtle tint) */}
              <div className={`absolute inset-0 bg-gradient-to-tr ${item.color} opacity-0 group-hover:opacity-40 mix-blend-overlay transition-opacity duration-500`}></div>

              {/* Text Content (Positioned at bottom) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-2 py-1 mb-2 text-[10px] font-bold uppercase tracking-wider text-white/80 border border-white/20 rounded-md backdrop-blur-sm">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                <div className="h-0 group-hover:h-6 overflow-hidden transition-all duration-300">
                  <p className="text-sm text-slate-300 flex items-center gap-1 pt-2">
                    Use this style <ArrowUpRight size={14} />
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile "View All" Button (Only visible on small screens) */}
        <div className="mt-12 text-center md:hidden">
          <button className="inline-flex items-center gap-2 text-indigo-600 font-semibold">
            View all templates <ArrowUpRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}