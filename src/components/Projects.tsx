import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { Loader2 } from "lucide-react";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  live?: string;
  order_index?: number;
};

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate API delay for better UX testing
    const timeout = setTimeout(() => {
      const dummyProjects: Project[] = [
        {
          id: 1,
          title: "AI Voice Chatbot",
          description:
            "A real-time conversational bot using LiveKit, Whisper STT, and OpenAI TTS.",
          image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
          tech: ["React", "Tailwind", "LiveKit", "OpenAI"],
          github: "https://github.com/yourusername/ai-voice-bot",
          live: "https://ai-voice-demo.vercel.app",
          order_index: 1,
        },
        {
          id: 2,
          title: "Portfolio Website",
          description:
            "Modern portfolio with smooth animations, responsive design, and glassmorphism UI.",
          image:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
          tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
          github: "https://github.com/yourusername/portfolio",
          live: "https://yourname.vercel.app",
          order_index: 2,
        },
        {
          id: 3,
          title: "Task Manager App",
          description:
            "Full-stack to-do app with real-time updates and drag-and-drop task management.",
          image:
            "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=800",
          tech: ["React", "Supabase", "TypeScript"],
          github: "https://github.com/yourusername/task-manager",
          live: "https://tasky.vercel.app",
          order_index: 3,
        },
      ];

      setProjects(dummyProjects);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A collection of my recent work in UI/UX design and web development
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-slate-900 animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">
              No projects yet. Add your first project to get started!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
