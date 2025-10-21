import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-text-primary overflow-hidden">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('Images/PSG clg entrance.jpg')" }}></div>
      
      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-primary/20 via-transparent to-base-200/80"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-base-200 via-base-200/60 to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 dark:bg-black/15"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-brand-primary/20 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-brand-secondary/20 rounded-full blur-xl animate-float-delayed"></div>
      
      {/* Main Content */}
      <div className="relative z-10 p-4 max-w-6xl mx-auto">
        {/* CSEA Badge */}
        <div className="inline-flex items-center px-6 py-3 bg-brand-primary/20 backdrop-blur-md border border-brand-primary/30 rounded-full text-brand-primary font-bold text-base mb-6 animate-fade-in-down shadow-xl" style={{ animationDelay: '0.1s', textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
          <span className="w-2 h-2 bg-brand-primary rounded-full mr-3 animate-pulse"></span>
          Computer Science & Engineering Association
        </div>
        
        {/* Main Heading */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-6 animate-fade-in-down leading-tight" style={{ animationDelay: '0.2s' }}>
          <div className="space-y-1 md:space-y-2">
            <div className="text-white drop-shadow-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
              Innovate.
            </div>
            <div className="text-white drop-shadow-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
              Collaborate.
            </div>
            <div className="text-white drop-shadow-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
              Lead the Future.
            </div>
          </div>
        </h1>
        
        {/* Subtitle */}
        <div className="max-w-3xl mx-auto text-base md:text-lg text-white mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s', textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
          <p className="mb-3">
            Welcome to the official hub of the 
            <span className="text-brand-primary font-bold" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.9)' }}> Computer Science and Engineering Association</span>.
          </p>
          <p className="text-center text-white" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
            Explore our work, join our events, and be a part of the next wave of technological advancement.
          </p>
        </div>
        
        {/* CTA Button */}
        <div className="flex justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <a 
            href="#about"
            className="group inline-flex items-center justify-center bg-brand-primary text-white font-semibold py-3 px-8 rounded-full text-base hover:bg-brand-primary-dark transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl min-w-[180px]"
          >
            <span>Explore Our Work</span>
            <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
        
      </div>
      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(-5deg); }
        }
        .animate-fade-in-down { animation: fade-in-down 1s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default Hero;