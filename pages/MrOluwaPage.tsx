
import React from 'react';
import { ViewState } from '../App';

interface MrOluwaPageProps {
  onNavigate: (view: ViewState) => void;
}

const MrOluwaPage: React.FC<MrOluwaPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 bg-white">
      {/* Dynamic Header Section */}
      <section className="relative h-[60vh] lg:h-[80vh] overflow-hidden bg-gray-900">
        <img 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1920&q=80" 
          alt="Mr. Oluwa Portrait" 
          className="w-full h-full object-cover opacity-50 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        <div className="absolute inset-0 flex items-end pb-20 px-4">
          <div className="max-w-7xl mx-auto w-full">
            <span className="text-blue-400 font-bold uppercase tracking-[0.3em] text-sm mb-4 block animate-in slide-in-from-bottom duration-700">The Visionary Founder</span>
            <h1 className="text-6xl lg:text-9xl font-black text-white leading-none tracking-tighter mb-4 animate-in slide-in-from-bottom delay-150 duration-700">
              Unilimo <br />Lazarous.
            </h1>
            <p className="text-gray-400 text-xl lg:text-3xl max-w-2xl font-light animate-in slide-in-from-bottom delay-300 duration-700">
              Transforming the digital landscape of Zabzugu through mentorship, technical excellence, and heart.
            </p>
          </div>
        </div>
      </section>

      {/* The Journey Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <div className="sticky top-32">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              A Passion for <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">Growth</span>.
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Known widely as <strong>Mr. Oluwa</strong>, Unilimo Lazarous Unibonkala is not just an IT Specialist; he is a bridge-builder for the youth of Northern Ghana. 
              </p>
              <p>
                With over a decade of hands-on experience in systems development and IT consultancy, he realized that true empowerment comes from practical, accessible knowledge.
              </p>
              <p className="font-serif italic text-2xl text-gray-900 border-l-4 border-blue-600 pl-8 my-10">
                "I founded Oluwa Tech to ensure that no child in Zabzugu feels left behind in this global digital race."
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-12">
          {/* Expertise Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 bg-blue-50 rounded-[2rem] border border-blue-100">
              <div className="text-3xl mb-4">💻</div>
              <h3 className="text-xl font-bold mb-2">Systems Specialist</h3>
              <p className="text-gray-600 text-sm">Deep expertise in designing enterprise-grade software and network infrastructures.</p>
            </div>
            <div className="p-8 bg-emerald-50 rounded-[2rem] border border-emerald-100">
              <div className="text-3xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-bold mb-2">Master Mentor</h3>
              <p className="text-gray-600 text-sm">Dedicated over 5,000 hours to training absolute beginners into job-ready professionals.</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-[3rem] p-10 lg:p-16">
            <h3 className="text-3xl font-bold mb-8">Professional Pillars</h3>
            <div className="space-y-8">
              {[
                { label: "Community First", desc: "Every project built at Oluwa Tech must serve a community need in Zabzugu." },
                { label: "Practicality over Theory", desc: "Teaching how to fix, build, and deploy—not just how to read about it." },
                { label: "Future Resilience", desc: "Preparing students for the AI-driven global economy." }
              ].map((pillar, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0 mt-1">
                    {i+1}
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-gray-900 mb-1">{pillar.label}</h4>
                    <p className="text-gray-600">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-blue-600 py-32 text-white overflow-hidden relative">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <span className="text-blue-200 font-bold uppercase tracking-widest text-sm mb-8 block">The Founder's Philosophy</span>
          <h2 className="text-4xl lg:text-6xl font-black mb-12 italic leading-tight">
            "We aren't just teaching code; we are teaching freedom through technology."
          </h2>
          <div className="h-px w-24 bg-white/30 mx-auto mb-12"></div>
          <div className="flex flex-col items-center">
            <img 
              src="https://picsum.photos/seed/sign/200/100" 
              alt="Signature" 
              className="h-16 invert opacity-80 mb-4"
            />
            <p className="font-bold text-xl tracking-tighter">Unilimo Lazarous Unibonkala</p>
            <p className="text-blue-200 text-sm">CEO & Founder, Oluwa Tech</p>
          </div>
        </div>
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Work Directly with Mr. Oluwa</h3>
          <p className="text-gray-500 text-lg mb-12">Whether you need high-level tech consultancy for your firm or personal mentorship, the door is always open.</p>
          <div className="flex flex-wrap justify-center gap-4">
             <button 
               onClick={() => onNavigate('contact')}
               className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-blue-700 transition-all"
             >
               Book Consultation
             </button>
             <button 
               onClick={() => onNavigate('training')}
               className="bg-gray-100 text-gray-900 px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition-all"
             >
               Join His Classes
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MrOluwaPage;
