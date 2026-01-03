
import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Values from '../components/Values';
import Contact from '../components/Contact';
import { ViewState } from '../App';

interface HomePageProps {
  onNavigate: (view: ViewState) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <>
      <Hero />
      <About />
      <section className="py-12 bg-white flex justify-center">
        <button 
          onClick={() => onNavigate('mr-oluwa')}
          className="group flex items-center gap-4 px-8 py-4 bg-gray-50 rounded-2xl border border-gray-200 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
        >
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <img src="https://picsum.photos/seed/oluwa/100/100" alt="Mr Oluwa Small" className="w-full h-full object-cover" />
          </div>
          <div className="text-left">
            <div className="text-sm font-bold opacity-60 uppercase tracking-widest leading-none mb-1">Founder Spotlight</div>
            <div className="text-xl font-bold">Meet Mr. Oluwa →</div>
          </div>
        </button>
      </section>
      <Services />
      <Values />
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Take Your Next Step</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <button 
              onClick={() => onNavigate('training')}
              className="bg-white px-8 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all border border-blue-100 text-left"
            >
              <div className="text-2xl mb-2">🎓</div>
              <div className="font-bold text-gray-900">Explore Courses</div>
              <div className="text-sm text-gray-500">View our professional training programs</div>
            </button>
            <button 
              onClick={() => onNavigate('services')}
              className="bg-white px-8 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all border border-blue-100 text-left"
            >
              <div className="text-2xl mb-2">💼</div>
              <div className="font-bold text-gray-900">Business Solutions</div>
              <div className="text-sm text-gray-500">Professional IT services for your company</div>
            </button>
            <button 
              onClick={() => onNavigate('portfolio')}
              className="bg-white px-8 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all border border-blue-100 text-left"
            >
              <div className="text-2xl mb-2">🚀</div>
              <div className="font-bold text-gray-900">Our Portfolio</div>
              <div className="text-sm text-gray-500">See projects built at Oluwa Tech</div>
            </button>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
};

export default HomePage;
