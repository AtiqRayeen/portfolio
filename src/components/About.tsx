import { GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-4">About Me</h2>
          <p className="text-lg text-neutral-600">A bit more about my journey</p>
        </div>

        <div className="bg-gradient-to-br from-primary-50 to-accent-50/30 rounded-3xl p-10 md:p-12 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-1 border border-primary-100">
          <div className="flex items-start gap-6">
            <div className="p-5 bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl shadow-lg flex-shrink-0">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-neutral-900 mb-6">Education</h3>
              <div className="space-y-6">
                <div>
                  <p className="font-semibold text-neutral-900 text-xl">B.Tech in Computer Science & Engineering</p>
                  <p className="text-neutral-600 text-lg mt-1">University of Lucknow</p>
                  <p className="text-neutral-500 mt-2">2023 - Present | CGPA: 7.32</p>
                </div>
                <div className="pt-4 border-t border-primary-200">
                  <p className="font-semibold text-neutral-900 text-lg">ISC 12th</p>
                  <p className="text-neutral-600 mt-1">City Montessori School, Lucknow</p>
                  <p className="text-neutral-500 mt-2">2022 | 95%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
