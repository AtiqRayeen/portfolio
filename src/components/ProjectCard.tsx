import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  live?: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  tech,
  github,
  live,
}: ProjectCardProps) {
  return (
    <motion.div
      // Adjusted max-w-sm to control card size (medium) and set a fixed height for consistency
      className="max-w-sm mx-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden border border-white/20 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 flex flex-col"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Image */}
      <div className="overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          // Kept image height h-48 for a medium card look
          className="w-full h-48 object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Content - flex-grow to make sure content pushes buttons to the bottom */}
      <div className="p-5 flex flex-col flex-grow">
        <div>
          <h3 className="text-xl font-semibold text-black mb-2">{title}</h3>
          
          {/* FIX 1: Changed text-black to text-gray-300 for visibility on dark background */}
          <p className="text-gray-800 text-sm mb-3">{description}</p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tech.map((t, index) => (
              <span
                key={index}
                className="text-xs bg-purple-600 text-white px-2 py-1 rounded-full whitespace-nowrap"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons - mt-auto ensures this section is always at the bottom */}
        <div className="flex gap-3 mt-auto pt-3 border-t border-white/10">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              // FIX 2: Changed text-slate-800 to text-gray-300 for visibility.
              // Added inline-flex for better logo/text alignment and prevents overflow by wrapping.
              className="inline-flex items-center gap-1 text-gray-800 hover:text-purple-400 transition"
            >
              {/* No overflow issue with current setup, but inline-flex helps alignment */}
              <Github size={18} />
              <span className="text-sm">Code</span>
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gray-800 hover:text-purple-400 transition"
            >
              <ExternalLink size={18} />
              <span className="text-sm">Live</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}