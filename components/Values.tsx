
import React from 'react';
import { VALUES } from '../constants';

const Values: React.FC = () => {
  return (
    <section id="values" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          <p className="text-gray-600">The pillars that define everything we do at Oluwa Tech.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map((item, index) => (
            <div key={index} className="text-center p-6 border border-gray-100 rounded-2xl hover:bg-blue-50/50 transition-all">
              <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-20 bg-blue-900 rounded-3xl p-8 lg:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
           <div className="max-w-2xl text-center lg:text-left">
             <h3 className="text-3xl font-bold mb-4">Ready to start your digital journey?</h3>
             <p className="text-blue-100 text-lg">Don't just watch the future happen. Build it. Join the hundreds of students already transforming their careers with Oluwa Tech.</p>
           </div>
           <a href="#contact" className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
             Join the Hub Today
           </a>
        </div>
      </div>
    </section>
  );
};

export default Values;
