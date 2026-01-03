
import React, { useState } from 'react';
import { ViewState } from '../App';

interface HeaderProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; view: ViewState }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Mr. Oluwa', view: 'mr-oluwa' },
    { label: 'About', view: 'about' },
    { label: 'Training', view: 'training' },
    { label: 'IT Solutions', view: 'services' },
    { label: 'Portfolio', view: 'portfolio' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('home')}>
            <span className="text-2xl font-bold text-blue-600 flex items-center">
              <span className="mr-2">Oluwa</span>
              <span className="text-gray-900">Tech</span>
            </span>
          </div>
          
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`text-sm font-semibold transition-colors ${
                  currentView === item.view ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button 
              onClick={() => handleNav('training')}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200"
            >
              Enroll Now
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-blue-600 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-4 px-4 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNav(item.view)}
              className={`block w-full text-left px-4 py-2 rounded-lg font-medium ${
                currentView === item.view ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => handleNav('training')}
            className="block w-full bg-blue-600 text-white text-center px-6 py-3 rounded-full font-semibold shadow-md"
          >
            Join the Hub
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
