import { Github, Linkedin, Mail } from 'lucide-react';
import profileImage from '../assets/my image.jpg';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 pt-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 mb-6 leading-tight">
              HI, I'M <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">ATIQUE</span>
            </h1>

            <p className="text-2xl md:text-3xl font-semibold text-neutral-700 mb-6">
              I am a UI/UX Designer & Developer
            </p>

            <p className="text-lg text-neutral-600 mb-8 leading-relaxed max-w-xl">
              Third-year CSE student at University of Lucknow, designing cool and intuitive digital
              experiences. Obsessed with pixel-perfect UI, smooth UX, and building awesome stuff on
              the web. Always learning, creating, and pushing boundaries—one website at a time.
            </p>

            <div className="flex gap-4 mb-8">
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-xl hover:from-primary-700 hover:to-primary-800 transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5 font-semibold"
              >
                View My Work
              </button>
              <a
                href="mailto:atiquerayeen@gmail.com"
                className="flex items-center gap-2 border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl hover:bg-primary-50 transition-all duration-300 hover:-translate-y-0.5 font-semibold"
              >
                Get in Touch
              </a>
            </div>

            <div className="flex gap-4">
              <a
                href="https://github.com/AtiqRayeen"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-300 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/atique-rayeen-a2728831a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:atiquerayeen@gmail.com"
                className="p-4 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl blur-2xl opacity-20"></div>
              <img
                src={profileImage}
                alt="Atique Ahmad Rayeen"
                className="relative w-80 h-80 md:w-96 md:h-96 object-cover rounded-3xl shadow-2xl border-4 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
