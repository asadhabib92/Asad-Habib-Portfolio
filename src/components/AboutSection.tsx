import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Star, Code, Rocket } from "lucide-react";

const highlights = [
  { icon: GraduationCap, title: "B.Tech CSE", subtitle: "2021–2025" },
  { icon: Star, title: "CGPA: 8.5", subtitle: "/ 10" },
  { icon: Code, title: "MERN Stack", subtitle: "Developer" },
  { icon: Rocket, title: "Passionate", subtitle: "Learner & Builder" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// ABOUT ME</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Turning Ideas Into <span className="text-gradient">Reality</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              I am an aspiring Full Stack Developer with strong hands-on experience in building 
              scalable web applications using modern technologies like{" "}
              <span className="text-foreground font-medium">React, Node.js, Express, and MongoDB</span>. 
              I enjoy solving real-world problems and creating responsive, user-centric digital experiences.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently pursuing my B.Tech in Computer Science, I combine academic knowledge with 
              practical experience to deliver high-quality solutions. My goal is to contribute to 
              innovative projects that make a meaningful impact.
            </p>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-6 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.subtitle}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
