
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="pt-20 bg-white min-h-screen flex flex-col lg:flex-row">
      {/* Left: Info Side */}
      <section className="lg:w-1/2 bg-gray-900 p-12 lg:p-24 flex flex-col justify-between text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10">
          <h1 className="text-6xl lg:text-8xl font-bold mb-12 tracking-tighter">Let's <br />Talk.</h1>
          <div className="space-y-12">
            <div>
              <div className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">Location</div>
              <p className="text-2xl font-medium">Nbolado Kogyili Hub,<br />Zabzugu, Northern Region, Ghana</p>
            </div>
            <div>
              <div className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">Direct Line</div>
              <p className="text-2xl font-medium">+233 557 751 280</p>
            </div>
            <div>
              <div className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">Email</div>
              <p className="text-2xl font-medium">info.oluwatech@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/10 relative z-10">
          <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Official Digital Hub of Zabzugu</p>
        </div>
      </section>

      {/* Right: Form Side */}
      <section className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center bg-gray-50">
        <div className="max-w-md mx-auto w-full">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Send a Message</h2>
          {isSubmitted ? (
            <div className="bg-white p-12 rounded-[2rem] shadow-xl text-center animate-in zoom-in-95 duration-500">
              <div className="text-6xl mb-6">📩</div>
              <h3 className="text-2xl font-bold mb-4">We've got it!</h3>
              <p className="text-gray-500 mb-8">Mr. Oluwa or a team member will reach out to you within one business day.</p>
              <button onClick={() => setIsSubmitted(false)} className="text-blue-600 font-bold hover:underline">Send another?</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                <input required type="text" className="w-full bg-white border border-gray-200 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email</label>
                <input required type="email" className="w-full bg-white border border-gray-200 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message</label>
                <textarea required rows={4} className="w-full bg-white border border-gray-200 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"></textarea>
              </div>
              <button type="submit" className="w-full bg-gray-900 text-white py-6 rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all shadow-xl flex justify-center items-center gap-3">
                Send Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
