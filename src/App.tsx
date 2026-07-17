import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { NewsGrid, MarketGrid } from './components/MainContent';
import { Sidebar } from './components/Sidebar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f9f9f9] font-sans text-gray-900">
      <Header />
      
      <main>
        <Hero />
        
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-10">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Left Column - Main Content (approx 70%) */}
            <div className="lg:w-8/12 xl:w-[72%]">
              <NewsGrid />
              <MarketGrid />
            </div>
            
            {/* Right Column - Sidebar (approx 30%) */}
            <div className="lg:w-4/12 xl:w-[28%]">
              <Sidebar />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
