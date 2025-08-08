import React from 'react';
import { Shield, Code, Users, Award } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const About: React.FC = () => {
  const [ref, inView] = useInView();

  const stats = [
    { icon: Shield, label: 'VAPT', value: 'Expert' },
    { icon: Code, label: 'Secure Coding', value: 'Skilled' },
    { icon: Users, label: 'Training', value: 'Available' },
    { icon: Award, label: 'Experience', value: 'Freelancer' },
  ];

  // New work experience data array
  const workExperience = [
    {
      company: 'Omnidimension US AI',
      role: 'Software Security Engineer (Freelancer)',
      duration: 'Freelanced',
      description:
        'Conducted vulnerability assessments and penetration tests for WebApps and All internal Assists, ensuring secure coding and risk mitigation.'
    },

    // Add more companies if needed
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            inView ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
               <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
  I'm a cybersecurity enthusiast specializing in vulnerability assessment, penetration testing, and secure development practices.  
  I am passionate about identifying and mitigating security vulnerabilities to help organizations improve their security posture.
              </p>

              {/* Work Experience Section */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  Work Experience
                </h3>
                <ul className="space-y-6">
                  {workExperience.map((job, idx) => (
                    <li key={idx} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <h4 className="text-xl font-bold text-primary-600 dark:text-primary-400">
                        {job.company}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        {job.role} — <span className="italic">{job.duration}</span>
                      </p>
                      <p className="text-gray-700 dark:text-gray-300">{job.description}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                {['VAPT', 'Security Engineering', 'Secure Coding', 'Risk Assessment', 'Security Training'].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <stat.icon className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
