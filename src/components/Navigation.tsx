import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-lg z-50 border-b border-primary-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('home')}
            className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent hover:from-primary-700 hover:to-accent-700 transition-all"
          >
            AAR
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-neutral-600 hover:text-primary-600 transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('skills')}
              className="text-neutral-600 hover:text-primary-600 transition-colors font-medium"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-neutral-600 hover:text-primary-600 transition-colors font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-neutral-600 hover:text-primary-600 transition-colors font-medium"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-neutral-600 hover:text-primary-600 transition-colors font-medium"
            >
              Contact
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neutral-900"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-primary-100">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-neutral-600 hover:text-primary-600 transition-colors text-left font-medium"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="text-neutral-600 hover:text-primary-600 transition-colors text-left font-medium"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-neutral-600 hover:text-primary-600 transition-colors text-left font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-neutral-600 hover:text-primary-600 transition-colors text-left font-medium"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-neutral-600 hover:text-primary-600 transition-colors text-left font-medium"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
