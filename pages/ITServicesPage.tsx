
import React from 'react';

const ITServicesPage: React.FC = () => {
  return (
    <div className="pt-20 bg-[#0a0c10] text-gray-300 min-h-screen selection:bg-cyan-500/30">
      {/* Tech Hero */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px]"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-1.5 bg-gray-800/50 backdrop-blur-md rounded-full border border-gray-700 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-8">
            Enterprise Ready
          </div>
          <h1 className="text-6xl lg:text-8xl font-bold text-white mb-8 tracking-tighter">
            Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Transformation</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We build high-performance software systems and IT infrastructure tailored to scale your business operations globally.
          </p>
        </div>
      </section>

      {/* Grid of Capabilities */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "System Architecture",
              desc: "Building the backbone of your business with scalable, secure server-side logic.",
              icon: "🏗️",
              tags: ["Cloud", "Security", "Scale"]
            },
            {
              title: "Web Solutions",
              desc: "Modern, high-conversion web platforms designed for speed and user experience.",
              icon: "🚀",
              tags: ["Frontend", "UX/UI", "SEO"]
            },
            {
              title: "Consulting",
              desc: "Expert tech audits and strategic roadmaps for long-term digital growth.",
              icon: "💡",
              tags: ["Audit", "Strategy", "Training"]
            },
            {
              title: "Managed IT",
              desc: "24/7 infrastructure support to keep your critical systems running smoothly.",
              icon: "🛡️",
              tags: ["Support", "Maintenance", "Uptime"]
            },
            {
              title: "Mobile Apps",
              desc: "Cross-platform mobile experiences that keep your users engaged everywhere.",
              icon: "📱",
              tags: ["iOS", "Android", "Flutter"]
            },
            {
              title: "Cloud Migration",
              desc: "Safely transitioning your local data to modern, accessible cloud ecosystems.",
              icon: "☁️",
              tags: ["AWS", "Google Cloud", "Migration"]
            }
          ].map((item, idx) => (
            <div key={idx} className="group p-10 rounded-3xl bg-gray-900/40 border border-gray-800 hover:border-cyan-500/50 transition-all relative overflow-hidden">
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-gray-500 mb-8 leading-relaxed">{item.desc}</p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-800 rounded-lg text-xs text-gray-400">{tag}</span>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Client Quote */}
      <section className="py-24 px-4 bg-gray-900/20">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-6xl text-cyan-500/20 font-serif leading-none mb-4">"</div>
          <h2 className="text-3xl lg:text-4xl text-white font-medium italic mb-12">
            "Oluwa Tech didn't just build us a website; they built us a digital operating system that saved us thousands in overhead costs."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-gray-800 rounded-full"></div>
            <div className="text-left">
              <div className="font-bold text-white">James Mensah</div>
              <div className="text-sm text-gray-500 uppercase tracking-widest">CEO, Ghana Logistics Hub</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ITServicesPage;
