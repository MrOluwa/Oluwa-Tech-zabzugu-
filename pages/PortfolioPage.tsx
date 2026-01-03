
import React from 'react';

const projects = [
  {
    title: "SchoolFlow Zabzugu",
    client: "Local Education Auth",
    year: "2024",
    category: "Software System",
    description: "A comprehensive management system tracking attendance and payroll for 50+ local institutions.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "EcoArtisan Market",
    client: "Craftsman Alliance",
    year: "2023",
    category: "E-commerce",
    description: "Bridging the gap between traditional weavers in the North and international markets.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Zabzugu News Hub",
    client: "Community Media",
    year: "2024",
    category: "Portal",
    description: "The first digital native news organization in the region, built for mobile-first consumption.",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80"
  }
];

const PortfolioPage: React.FC = () => {
  return (
    <div className="pt-20 bg-white min-h-screen">
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-8">
            <h1 className="text-6xl lg:text-9xl font-black text-gray-900 tracking-tighter leading-none">
              Selected <br />
              <span className="text-gray-300">Works</span>
            </h1>
            <p className="text-gray-500 text-xl max-w-sm mb-4">
              A curated selection of projects where technology meets community needs.
            </p>
          </div>

          <div className="space-y-48">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                  <div className="lg:w-2/3 overflow-hidden rounded-[2.5rem] bg-gray-100 shadow-xl group-hover:shadow-2xl transition-all duration-700">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full aspect-[16/9] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                    />
                  </div>
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                      <span>{project.category}</span>
                      <span className="w-8 h-px bg-gray-200"></span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                      {project.description}
                    </p>
                    <div className="pt-6 border-t border-gray-100">
                      <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Client</div>
                      <div className="text-xl font-bold text-gray-900">{project.client}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study CTA */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-8">Your project is next.</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">We are currently taking on new projects for the upcoming quarter. Let's discuss your vision.</p>
          <button className="bg-gray-900 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-xl">
            Book a Strategy Session
          </button>
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
