import { Sparkles } from 'lucide-react';

export default function Skills() {
  const skills = [
    'UI/UX Design',
    'Figma',
    'Canva',
    'React',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'Express.js',
    'Tailwind CSS',
    'Bootstrap',
    'HTML',
    'CSS',
    'Python',
    'C/C++',
    'Git',
  ];

  return (
    <section id="skills" className="py-24 bg-gradient-to-br from-primary-50/30 via-white to-accent-50/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-4">Skills & Technologies</h2>
          <p className="text-lg text-neutral-600">Tools and technologies I work with</p>
        </div>

        <div className="relative">
          <div className="flex animate-scroll gap-6 mb-6">
            {[...skills, ...skills].map((skill, index) => (
              <div key={index} className="flex items-center gap-3 flex-shrink-0">
                <span className="px-8 py-4 bg-white text-neutral-800 rounded-full border-2 border-primary-200 font-medium whitespace-nowrap shadow-md hover:shadow-lg hover:border-primary-400 transition-all duration-300 hover:-translate-y-1">
                  {skill}
                </span>
                <Sparkles className="w-5 h-5 text-primary-400 flex-shrink-0" />
              </div>
            ))}
          </div>

          <div className="flex animate-scroll-reverse gap-6">
            {[...skills.slice().reverse(), ...skills.slice().reverse()].map((skill, index) => (
              <div key={index} className="flex items-center gap-3 flex-shrink-0">
                <span className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full font-medium whitespace-nowrap shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {skill}
                </span>
                <Sparkles className="w-5 h-5 text-accent-400 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
