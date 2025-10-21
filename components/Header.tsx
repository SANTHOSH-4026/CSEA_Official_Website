import React, { useState, useEffect, useRef } from 'react';
import { Theme } from '../App';
import { NAV_LINKS, CSEA_LOGO_URL } from '../constants';
import { SunIcon, MoonIcon } from './Icons';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  const headerClasses = `
    fixed top-0 left-0 w-full z-40 transition-all duration-300
    ${isScrolled ? 'bg-base-100/90 backdrop-blur-sm shadow-lg border-b border-gray-200 dark:border-gray-700' : 'bg-transparent'}
  `;

  const navLinkClasses = `
    font-bold transition-all duration-300 px-3 py-2 rounded-md hover:scale-105
    ${isScrolled 
      ? 'text-text-primary hover:text-brand-primary' 
      : 'text-white hover:text-white'
    }
  `;

  return (
    <header className={headerClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex-shrink-0">
             <img className={`h-16 w-16 object-contain rounded-full transition-all duration-300 ${isScrolled ? '' : 'border-2 border-white/50'}`} src={"Images/csea_logo.png"} alt="CSEA Logo" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={navLinkClasses}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right side items */}
          <div className="flex items-center">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${isScrolled ? 'text-text-primary hover:text-brand-primary hover:bg-base-200/70 border border-gray-300 dark:border-gray-600 shadow-sm' : 'text-white hover:text-white hover:bg-white/30 drop-shadow-lg'}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Login Button (Desktop) */}
            <div className="hidden md:block ml-4">
              <a
                href="/member.html"
                className={`${navLinkClasses} px-4 py-2 rounded-md text-sm border-2 transition-all duration-300 font-semibold ${isScrolled ? 'border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white shadow-sm' : 'border-white text-white hover:bg-white/20 hover:text-white'}`}
              >
                Login
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden ml-2">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative h-8 w-8 focus:outline-none"
                aria-label="Open menu"
              >
                <div className="block w-5 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span
                    aria-hidden="true"
                    className={`block absolute h-0.5 w-7 bg-current transform transition duration-500 ease-in-out ${isMenuOpen ? 'rotate-45' : '-translate-y-2'} ${isScrolled ? 'text-text-primary' : 'text-white drop-shadow-md'}`}
                  ></span>
                  <span
                    aria-hidden="true"
                    className={`block absolute h-0.5 w-7 bg-current transform transition duration-500 ease-in-out ${isMenuOpen ? 'opacity-0' : ''} ${isScrolled ? 'text-text-primary' : 'text-white drop-shadow-md'}`}
                  ></span>
                  <span
                    aria-hidden="true"
                    className={`block absolute h-0.5 w-7 bg-current transform transition duration-500 ease-in-out ${isMenuOpen ? '-rotate-45' : 'translate-y-2'} ${isScrolled ? 'text-text-primary' : 'text-white drop-shadow-md'}`}
                  ></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-base-100/95 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-bold text-text-primary hover:text-brand-primary hover:scale-105 transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
               <a href="/member.html" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-semibold text-text-primary hover:text-brand-primary hover:bg-base-200 transition-all duration-300">
                 Login
               </a>
            </div>
          </div>
        </div>
      )}
       <style>{`
        @keyframes fade-in-fast {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-fast { animation: fade-in-fast 0.2s ease-out forwards; }
      `}</style>
    </header>
  );
};

export default Header;
