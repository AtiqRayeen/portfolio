import { Mail, MapPin, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-primary-50/30 via-white to-accent-50/20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-4">Get In Touch</h2>
          <p className="text-lg text-neutral-600">
            I'm always open to discussing new opportunities and collaborations
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl shadow-primary-500/5 border border-primary-100 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-neutral-900 mb-8 text-center">Contact Information</h3>
          <div className="space-y-6">
            <a
              href="mailto:atiquerayeen@gmail.com"
              className="flex items-center gap-4 text-neutral-600 hover:text-primary-600 transition-colors group"
            >
              <div className="p-4 bg-primary-50 rounded-xl group-hover:bg-gradient-to-br group-hover:from-primary-600 group-hover:to-accent-600 transition-all">
                <Mail className="w-6 h-6 text-primary-600 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-neutral-500 font-medium">Email</p>
                <p className="font-semibold">atiquerayeen@gmail.com</p>
              </div>
            </a>

            <div className="flex items-center gap-4 text-neutral-600">
              <div className="p-4 bg-primary-50 rounded-xl">
                <MapPin className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-neutral-500 font-medium">Location</p>
                <p className="font-semibold">Lucknow, Uttar Pradesh, India</p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-neutral-200">
            <h4 className="text-lg font-semibold text-neutral-900 mb-6 text-center">Connect With Me</h4>
            <div className="flex gap-4 justify-center">
              <a
                href="https://github.com/AtiqRayeen"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-primary-50 hover:bg-gradient-to-br hover:from-primary-600 hover:to-accent-600 rounded-xl transition-all group shadow-md hover:shadow-lg"
              >
                <Github className="w-6 h-6 text-primary-600 group-hover:text-white" />
              </a>
              <a
                href="https://www.linkedin.com/in/atique-rayeen-a2728831a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-primary-50 hover:bg-gradient-to-br hover:from-primary-600 hover:to-accent-600 rounded-xl transition-all group shadow-md hover:shadow-lg"
              >
                <Linkedin className="w-6 h-6 text-primary-600 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
