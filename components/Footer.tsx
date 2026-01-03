
import React from 'react';
import { ViewState } from '../App';

interface FooterProps {
  onNavigate?: (view: ViewState) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://facebook.com/oluwatech',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/oluwatech',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com/oluwatech',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/company/oluwatech',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
  ];

  const handleNav = (view: ViewState) => {
    if (onNavigate) {
      onNavigate(view);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="text-2xl font-bold text-white mb-6">Oluwa Tech</div>
            <p className="max-w-md mb-6 leading-relaxed">
              A modern technology empowerment hub in Northern Ghana, dedicated to raising the next generation of African digital innovators through hands-on learning and mentorship.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg"
                  title={social.name}
                >
                  <span className="sr-only">{social.name}</span>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-left">
              <li><button onClick={() => handleNav('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => handleNav('mr-oluwa')} className="hover:text-white transition-colors">Meet Mr. Oluwa</button></li>
              <li><button onClick={() => handleNav('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => handleNav('training')} className="hover:text-white transition-colors">Training Programs</button></li>
              <li><button onClick={() => handleNav('services')} className="hover:text-white transition-colors">Our Services</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Get Help</h4>
            <ul className="space-y-4 text-left">
              <li><button onClick={() => handleNav('contact')} className="hover:text-white transition-colors">Contact Support</button></li>
              <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} Oluwa Tech. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Founded by Unilimo Lazarous Unibonkala (Mr Oluwa)</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
