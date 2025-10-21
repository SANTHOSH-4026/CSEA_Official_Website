
import React from 'react';
import { SocialLinks } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-100 text-text-primary">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold">Computer Science and Engineering Association</h3>
            <p className="text-text-secondary">Innovate. Collaborate. Lead.</p>
          </div>
          <div className="flex justify-center">
            <SocialLinks />
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-base text-text-secondary">
          &copy; {currentYear} CSEA. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;