import Header from "./components/Header";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase"; // Import the new component
import Generator from "./components/Generator";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <Hero />
      <Showcase /> {/* Place it here */}
      
      {/* Add an ID so the "Start Designing" buttons scroll here */}
      <div id="generator-section">
        <Generator />
      </div>
      
      <About />
      <Footer />
    </main>
  );
}