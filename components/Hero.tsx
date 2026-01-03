
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/3 bg-blue-100 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-1/2 h-1/2 bg-emerald-50 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-gray-900 mb-6">
            Empowering <span className="text-gradient">Africa's</span> <br />
            Digital Future
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0">
            Join Oluwa Tech, Ghana's premier technology empowerment hub. We transform beginners into confident problem solvers, developers, and innovators through practical hands-on training.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#services" className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200">
              Explore Our Programs
            </a>
            <a href="#about" className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-full font-bold text-lg hover:bg-gray-50 transition-all shadow-sm">
              Meet Mr. Oluwa
            </a>
          </div>
          
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 grayscale opacity-70">
            <div className="text-sm font-semibold text-gray-400 tracking-widest uppercase">Trusted in Zabzugu & Beyond</div>
          </div>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80" 
              alt="Students learning tech" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
          </div>
          {/* Floating stats card */}
          <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-xl shadow-xl hidden md:block">
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="text-sm text-gray-500 font-medium">Trained Professionals</div>
          </div>
          <div className="absolute -top-6 -right-6 z-20 bg-emerald-500 p-6 rounded-xl shadow-xl hidden md:block">
            <div className="text-white text-lg font-bold">100% Practical</div>
            <div className="text-emerald-50 text-xs">Project-based learning</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
