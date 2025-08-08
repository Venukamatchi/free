import React from 'react';
import { Shield, Search, Code, Users } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const Services: React.FC = () => {
  const [ref, inView] = useInView();

  const services = [
    {
      icon: Search,
      title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
      description: 'Security assessments to identify vulnerabilities in web applications, networks, and systems.'
    },
    {
      icon: Shield,
      title: 'Security Engineering & Architecture Review',
      description: 'Security reviews of systems and guidance on implementing security best practices.'
    },
    {
      icon: Code,
      title: 'Secure Coding Audits & Best Practices',
      description: 'Code reviews focusing on security vulnerabilities and secure development practices.'
    },
    {
      icon: Users,
      title: 'Security Awareness Training & Workshops',
      description: 'Training programs to enhance security awareness for developers and teams.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`transition-all duration-1000 ${inView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Services
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg"
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 mr-4">
                    <service.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {service.title}
                  </h3>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;