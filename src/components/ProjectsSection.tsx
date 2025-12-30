import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Farmify",
    description:
      "Full-stack platform connecting farmers directly with buyers. Features crop listing, order management, and secure transactions.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    // demoLink: "#",
    // sourceLink: "#",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Food Delivery App",
    description:
      "Responsive food delivery platform with real-time order tracking, authentication, cart system, and order management.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    // frontendLink: "#",
    // backendLink: "#",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Chat Application",
    description:
      "Real-time chat application using Socket.IO with JWT authentication and secure login functionality.",
    tech: ["MERN Stack", "Socket.IO", "JWT"],
    // frontendLink: "#",
    // backendLink: "#",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -10, rotateY: 5, rotateX: 5 }}
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
      className="group"
    >
      <div className={`glass rounded-2xl overflow-hidden h-full`}>
        {/* Project header with gradient */}
        <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),transparent)]" />
          <span className="text-4xl font-bold text-foreground/80 font-mono">
            {project.title.charAt(0)}
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          {/* <div className="flex gap-3">
            {project.demoLink && (
              <Button size="sm" asChild>
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.sourceLink && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.sourceLink} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  Source
                </a>
              </Button>
            )}
            {project.frontendLink && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.frontendLink} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  Frontend
                </a>
              </Button>
            )}
            {project.backendLink && (
              <Button variant="outline" size="sm" asChild>
                <a href={project.backendLink} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  Backend
                </a>
              </Button>
            )}
          </div> */}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// PROJECTS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for building
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
