
import React from 'react';

const courses = [
  {
    id: "01",
    title: "ICT Fundamentals",
    tagline: "The Digital Launchpad",
    duration: "12 Weeks",
    intensity: "Practical",
    modules: ["Operating Systems", "Cloud Tools", "Netiquette", "Digital Safety"]
  },
  {
    id: "02",
    title: "Full Stack Web",
    tagline: "Build the Web",
    duration: "24 Weeks",
    intensity: "Advanced",
    modules: ["React & Node.js", "UI Frameworks", "API Design", "Deployment"]
  },
  {
    id: "03",
    title: "Graphic & Brand",
    tagline: "Visual Storytelling",
    duration: "16 Weeks",
    intensity: "Creative",
    modules: ["Adobe Suite", "Design Thinking", "Branding", "Marketing"]
  },
  {
    id: "04",
    title: "Hardware Lab",
    tagline: "The Repair Master",
    duration: "16 Weeks",
    intensity: "Hands-on",
    modules: ["Circuit Design", "Component Repair", "Diagnostics", "Networking"]
  }
];

const TrainingPage: React.FC = () => {
  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* Academy Hero */}
      <section className="bg-white py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-blue-600 font-bold mb-6">
              <span className="w-12 h-0.5 bg-blue-600"></span>
              OLUWA TECH ACADEMY
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-tight">
              Don't just learn. <br />
              <span className="text-blue-600">Master the craft.</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our curriculum is built on real-world industry requirements. No fluff, no outdated theories—just the skills you need to build a career.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-[2rem] p-10 border border-gray-200 hover:border-blue-500 transition-all group flex flex-col md:flex-row gap-8 shadow-sm hover:shadow-2xl">
              <div className="md:w-1/4">
                <div className="text-6xl font-black text-gray-100 group-hover:text-blue-50 transition-colors mb-4">{course.id}</div>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Duration</div>
                    <div className="font-bold text-gray-900">{course.duration}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Level</div>
                    <div className="font-bold text-blue-600">{course.intensity}</div>
                  </div>
                </div>
              </div>
              <div className="md:w-3/4 flex flex-col">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-blue-500 font-medium mb-6">{course.tagline}</p>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold text-gray-900 uppercase mb-4">Core Modules:</h4>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {course.modules.map((m, idx) => (
                      <li key={idx} className="flex items-center text-gray-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="mt-8 bg-gray-900 text-white py-4 rounded-xl font-bold group-hover:bg-blue-600 transition-colors">
                  View Full Syllabus
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="pb-24 px-4">
        <div className="max-w-7xl mx-auto bg-blue-600 rounded-[3rem] p-16 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Apply for the next cohort</h2>
            <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto">Limited seats are available to ensure high-quality, 1-on-1 mentorship with Mr. Oluwa.</p>
            <button className="bg-white text-blue-600 px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl">
              Start Application
            </button>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </div>
      </section>
    </div>
  );
};

export default TrainingPage;
