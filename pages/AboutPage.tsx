
import React from 'react';
import { VALUES } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-20 bg-[#fdfaf6]">
      {/* Editorial Header */}
      <section className="py-24 px-4 border-b border-orange-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-end">
            <div className="lg:w-2/3">
              <span className="text-orange-600 font-bold tracking-widest uppercase text-sm">Our Roots</span>
              <h1 className="text-6xl lg:text-8xl font-serif text-gray-900 mt-4 leading-none">
                Innovation <br />
                <span className="italic text-orange-800">from the heart</span> <br />
                of Zabzugu.
              </h1>
            </div>
            <div className="lg:w-1/3 pb-4">
              <p className="text-gray-600 text-xl leading-relaxed">
                Oluwa Tech isn't just a business. It's a movement to redefine the digital landscape of Northern Ghana.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Story Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div className="relative">
            <div className="sticky top-32">
              <div className="rounded-[4rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 aspect-[4/5]">
                <img 
                  src="https://picsum.photos/seed/oluwa_founder/800/1000" 
                  alt="Mr. Oluwa Founder" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            </div>
          </div>
          
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">The Man Behind the Vision</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Unilimo Lazarous Unibonkala, known by many as <strong>Mr. Oluwa</strong>, noticed a gap. While the world raced ahead into the AI era, his community in Zabzugu faced a digital divide.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed italic border-l-4 border-orange-400 pl-6">
                "My mission was simple: take the complex world of computing and make it as accessible as a conversation in the marketplace."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-4">
                <div className="text-4xl">🎯</div>
                <h3 className="font-bold text-xl">The Mission</h3>
                <p className="text-gray-600">To democratize tech skills through hands-on, practical mentorship that leads to real jobs.</p>
              </div>
              <div className="space-y-4">
                <div className="text-4xl">✨</div>
                <h3 className="font-bold text-xl">The Vision</h3>
                <p className="text-gray-600">To become Africa’s lighthouse for grassroots tech empowerment and sustainable innovation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Values Display */}
      <section className="py-24 bg-gray-900 text-white rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-4xl font-bold mb-20 uppercase tracking-tighter">Our Core DNA</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-800">
            {VALUES.map((val, idx) => (
              <div key={idx} className="p-12 border border-gray-800 hover:bg-orange-600 transition-colors duration-500 group">
                <div className="text-5xl mb-8 group-hover:scale-125 transition-transform">{val.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{val.title}</h3>
                <p className="text-gray-400 group-hover:text-white transition-colors">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
