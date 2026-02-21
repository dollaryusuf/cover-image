"use client";
import { useState } from "react";
import { Sparkles, Wand2, Download, RefreshCw, Image as ImageIcon, AlertCircle } from "lucide-react";

export default function Generator() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState("Cinematic");
  const [error, setError] = useState<string | null>(null);

  const styles = ["Cinematic", "3D Render", "Abstract", "Cyberpunk", "Minimalist", "Oil Painting"];

  const handleGenerate = async () => {
    if (!prompt) return;

    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    // Enhance prompt with selected style
    const enhancedPrompt = `${prompt}, ${selectedStyle} style, highly detailed, 8k, masterpiece`;

    try {
      const response = await fetch("/api/ai-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: enhancedPrompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image");
      }

      setGeneratedImage(data.image);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `ai-art-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSurpriseMe = () => {
    const prompts = [
      "A futuristic city floating in the clouds, golden hour lighting",
      "Minimalist geometric shapes with pastel colors, 4k resolution",
      "A cyberpunk street food vendor in Tokyo, neon lights, rain reflections",
      "Abstract oil painting of a stormy ocean, vivid blue and orange colors",
      "A cozy coffee shop interior with plants and sunlight, isometric view"
    ];
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  };

  return (
    <section id="generator" className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Turn words into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">art.</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Describe your ideal image and select a style.
          </p>
        </div>

        {/* --- MAIN INTERFACE --- */}
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col lg:flex-row min-h-[600px]">
          
          {/* LEFT: CONTROLS */}
          <div className="w-full lg:w-[400px] bg-slate-50 border-r border-slate-200 p-8 flex flex-col">
            
            {/* Prompt Input */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">Your Prompt</label>
                <button 
                  onClick={handleSurpriseMe}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors"
                >
                  <Sparkles size={12} /> Surprise me
                </button>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., A minimalist landscape with mountains at sunset..."
                className="w-full h-32 p-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none text-sm leading-relaxed shadow-sm transition-all"
              />
            </div>

            {/* Style Selection */}
            <div className="mb-8">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 block">Art Style</label>
              <div className="flex flex-wrap gap-2">
                {styles.map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                      selectedStyle === style 
                        ? "bg-slate-900 text-white border-slate-900 shadow-md" 
                        : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Error Message Display */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            {/* Generate Button */}
            <div className="mt-auto">
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt}
                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                  isGenerating || !prompt 
                    ? "bg-slate-300 cursor-not-allowed shadow-none" 
                    : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/25 active:scale-95 hover:brightness-110"
                }`}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw size={20} className="animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} /> Generate Art
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT: PREVIEW AREA */}
          <div className="flex-1 bg-slate-100/50 relative flex items-center justify-center p-8 lg:p-12">
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>

            {/* Empty State */}
            {!generatedImage && !isGenerating && (
              <div className="text-center max-w-sm">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center mx-auto mb-6 rotate-3">
                  <ImageIcon size={32} className="text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to create?</h3>
                <p className="text-slate-500">
                  Enter a prompt on the left to generate your unique cover image.
                </p>
              </div>
            )}

            {/* Loading State */}
            {isGenerating && (
              <div className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600 animate-pulse" size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 animate-pulse">Creating your masterpiece...</h3>
                <p className="text-slate-500 text-sm mt-2">This usually takes about 5-10 seconds</p>
              </div>
            )}

            {/* Result State */}
            {generatedImage && !isGenerating && (
              <div className="relative w-full max-w-3xl animate-in fade-in zoom-in duration-500 group">
                <div className="relative rounded-xl overflow-hidden shadow-2xl ring-1 ring-slate-900/5 bg-white">
                  {/* The Image */}
                  <img 
                    src={generatedImage} 
                    alt="AI Generated Cover" 
                    className="w-full h-auto object-cover aspect-video"
                  />
                  
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                    <button 
                      onClick={handleDownload}
                      className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-indigo-50 transition-colors shadow-xl transform hover:scale-105 duration-200"
                    >
                      <Download size={18} /> Download
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}