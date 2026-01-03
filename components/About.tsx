
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold uppercase tracking-wider mb-4">
              Our Hub
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Transforming Lives Through Practical Skills
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Established by Mr. Oluwa (Unilimo Lazarous Unibonkala), Oluwa Tech is more than just a training center—it's a hub of innovation located in the heart of Zabzugu, Northern Ghana.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              We specialize in bridging the digital divide, providing world-class ICT training and IT services designed to turn the youth into creators of technology, not just consumers.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-blue-600 mb-1">Our Vision</h4>
                <p className="text-sm text-gray-500">To become Africa’s most trusted tech empowerment hub, raising innovators for real-world problems.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-emerald-600 mb-1">Our Mission</h4>
                <p className="text-sm text-gray-500">To make tech education practical, affordable, and accessible to everyone through hands-on mentorship.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl relative z-10">
                <img 
                  src="https://picsum.photos/seed/oluwa/400/400" 
                  alt="Mr. Oluwa Founder" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-blue-100 rounded-full -z-0"></div>
              <div className="absolute bottom-4 right-0 bg-blue-600 text-white p-4 rounded-xl shadow-lg z-20">
                <div className="font-bold">Mr. Oluwa</div>
                <div className="text-xs opacity-80">Founder & IT Specialist</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
