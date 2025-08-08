import React from 'react';
import { Shield, Mail, Phone, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-primary-400" />
              <span className="font-bold text-xl">Venukamatchi P</span>
            </div>
            <p className="text-gray-400 mb-4">
              Cybersecurity Professional specializing in VAPT, Security Engineering, and Secure Development.
            </p>
            <p className="text-sm text-gray-500">
              Securing Your Digital Future, One Vulnerability at a Time
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo(item.toLowerCase())}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">VAPT</li>
              <li className="text-gray-400">Security Engineering</li>
              <li className="text-gray-400">Secure Coding</li>
              <li className="text-gray-400">Security Training</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href="mailto:pvenukamatchi12b420@gmail.com"
                className="flex items-center text-gray-400 hover:text-primary-400 transition-colors duration-200"
              >
                <Mail className="h-4 w-4 mr-2" />
                Email
              </a>
              <a
                href="tel:+919080221016"
                className="flex items-center text-gray-400 hover:text-primary-400 transition-colors duration-200"
              >
                <Phone className="h-4 w-4 mr-2" />
                Phone
              </a>
              <a
                href="https://www.linkedin.com/in/venukamatchi-p/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-400 hover:text-primary-400 transition-colors duration-200"
              >
                <Linkedin className="h-4 w-4 mr-2" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Venukamatchi P. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center mt-2 md:mt-0">
            Made with <Heart className="h-4 w-4 mx-1 text-red-500" /> for cybersecurity
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;