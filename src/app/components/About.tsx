"use client";
import { Zap, Layout, Download, Palette, Globe, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-6 h-6 text-amber-500" />,
    title: "Lightning Fast",
    description: "Generate high-quality covers in seconds. No complex software, no learning curve.",
    bg: "bg-amber-50",
  },
  {
    icon: <Layout className="w-6 h-6 text-indigo-500" />,
    title: "Modern Layouts",
    description: "Choose from professionally designed templates that look great on any platform.",
    bg: "bg-indigo-50",
  },
  {
    icon: <Palette className="w-6 h-6 text-pink-500" />,
    title: "Full Customization",
    description: "Tweak colors, fonts, patterns, and shadows to match your personal brand perfectly.",
    bg: "bg-pink-50",
  },
  {
    icon: <Download className="w-6 h-6 text-emerald-500" />,
    title: "High-Res Export",
    description: "Download crisp PNGs ready for Hashnode, Dev.to, Medium, or LinkedIn.",
    bg: "bg-emerald-50",
  },
  {
    icon: <Globe className="w-6 h-6 text-blue-500" />,
    title: "Browser Based",
    description: "Works everywhere. No heavy downloads or installations required.",
    bg: "bg-blue-50",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-slate-500" />,
    title: "100% Free & Private",
    description: "We don't store your data. Everything happens locally in your browser.",
    bg: "bg-slate-50",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background slice */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold uppercase tracking-wider mb-4">
            Why CoverCraft?
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Everything you need to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              create stunning visuals.
            </span>
          </h2>
          <p className="text-lg text-slate-600">
            Don't let a bad cover image ruin your great content. We provide the tools to make your articles stand out in the feed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}