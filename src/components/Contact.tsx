import React, { useState } from 'react';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const Contact: React.FC = () => {
  const [ref, inView] = useInView();

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'pvenukamatchi12b420@gmail.com',
      href: 'mailto:pvenukamatchi12b420@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9080221016',
      href: 'tel:+919080221016'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'venukamatchi-p',
      href: 'https://www.linkedin.com/in/venukamatchi-p/'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Available for Remote Work',
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`transition-all duration-1000 ${inView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Get In Touch
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((contact, index) => (
                  <div key={index} className="flex items-center">
                    <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 mr-4">
                      <contact.icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {contact.label}
                      </div>
                      {contact.href ? (
                        <a
                          href={contact.href}
                          target={contact.href.startsWith('http') ? '_blank' : undefined}
                          rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <span className="text-gray-900 dark:text-white">
                          {contact.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;