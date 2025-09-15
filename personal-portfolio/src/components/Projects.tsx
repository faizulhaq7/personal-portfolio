import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Mic, Film, Code2, Database, Brain, Sparkles } from 'lucide-react';

interface ProjectProps {
  title: string;
  description: string;
  techStack: string[];
  liveLink?: string;
  githubLink?: string;
  icon: React.ReactNode;
  gradient: string;
}

const ProjectCard = ({ title, description, techStack, liveLink, githubLink, icon, gradient }: ProjectProps) => (
  <div className="group cyber-glass p-6 h-full hover:scale-105 transition-all duration-500">
    {/* Project Icon */}
    <div className={`w-16 h-16 rounded-xl ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    
    {/* Project Info */}
    <div className="space-y-4">
      <h3 className="text-2xl font-spartan font-bold text-glow-primary group-hover:text-glow-secondary transition-all">
        {title}
      </h3>
      
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
      
      {/* Tech Stack */}
      <div className="space-y-2">
        <h4 className="text-sm font-spartan font-semibold text-primary">Tech Stack:</h4>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, index) => (
            <span 
              key={index}
              className="px-3 py-1 text-xs font-spartan font-medium bg-primary/10 border border-primary/20 rounded-full text-primary hover:bg-primary/20 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        {liveLink && (
          <Button variant="cyber" size="sm" className="flex-1" asChild>
            <a href={liveLink} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </Button>
        )}
        {githubLink && (
          <Button variant="glass" size="sm" className="flex-1" asChild>
            <a href={githubLink} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </Button>
        )}
      </div>
    </div>
  </div>
);

export const Projects = () => {
  const projects: ProjectProps[] = [
    {
      title: "Desktop Voice Assistant",
      description: "Built a sophisticated voice-controlled assistant using Python, PyQt5, and 15+ libraries, achieving 90% task accuracy. Designed regex-based command parsing and integrated OpenWeather, NewsAPI, and Wikipedia APIs. Improved functionality by 50% and boosted user engagement by 40% with real-time updates for 100+ users.",
      techStack: ["Python", "PyQt5", "Speech Recognition", "APIs", "Regex", "OpenWeather", "NewsAPI", "Wikipedia"],
      githubLink: "https://github.com/faizulhaq7",
      icon: <Mic className="w-8 h-8 text-white" />,
      gradient: "bg-gradient-to-br from-primary/20 to-accent/20"
    },
    {
      title: "Sorting Visualizer",
      description: "Built an interactive sorting visualizer using HTML5, CSS3, and vanilla JavaScript to demonstrate the inner workings of popular algorithms. Implemented 6 sorting techniques—Insertion Sort, Bubble Sort, Selection Sort, Merge Sort, Heap Sort, and Quick Sort—with adjustable speed and array size for enhanced educational value. Designed the UI for clarity and performance, enabling users to explore and understand sorting logic visually.",
      techStack: ["HTML5", "CSS3", "JavaScript", "Sorting Algorithms", "DOM Manipulation", "UI Design"],
      liveLink: "https://faizulhaq7.github.io/Sorting-Visualizer",
      githubLink: "https://github.com/faizulhaq7/Sorting-Visualizer",
      icon: <Database className="w-8 h-8 text-white" />,
      gradient: "bg-gradient-to-br from-accent/20 to-secondary/20"
    },
    {
      title: "Movie Recommendation System",
      description: "Built a Python-based movie recommendation web app using Streamlit and Pandas. Integrated TMDb API to dynamically fetch posters, using similarity-based filtering for recommendations. Features an intuitive interface with real-time movie suggestions based on user preferences.",
      techStack: ["Python", "Streamlit", "Pandas", "TMDb API", "Machine Learning", "Similarity Filtering"],
      githubLink: "https://github.com/faizulhaq7/Movie-Recommender-System",
      icon: <Film className="w-8 h-8 text-white" />,
      gradient: "bg-gradient-to-br from-secondary/20 to-primary/20"
    },
    {
      title: "Password Generator",
      description: "Built a secure and customizable password generator using HTML, CSS, and JavaScript. Supports dynamic password length, character type selection (uppercase, lowercase, numbers, symbols), real-time strength indication, and clipboard copy functionality. Designed with a responsive UI and intuitive slider interaction. Deployed live on Vercel for accessibility and performance.",
      techStack: ["JavaScript", "HTML", "CSS", "Responsive UI", "DOM Manipulation", "Vercel"],
      liveLink: "https://password-generator-project-faizulhaq7.vercel.app/",
      githubLink: "https://github.com/faizulhaq7/password-generator",
      icon: <Brain className="w-8 h-8 text-white" />,
      gradient: "bg-gradient-to-br from-primary/20 to-secondary/20"
    }
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, hsl(var(--primary)) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, hsl(var(--secondary)) 0%, transparent 50%)
          `
        }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 cyber-glass px-6 py-3 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-spartan font-semibold text-primary">Featured Work</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-spartan font-black text-glow-primary mb-6">
            MY <span className="text-glow-secondary">PROJECTS</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore my latest projects showcasing expertise in Python development, 
            machine learning, and innovative solutions that solve real-world problems.
          </p>
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="cyber-glass p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-spartan font-bold text-glow-accent mb-4">
              Interested in Collaboration?
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm always open to discussing new opportunities and exciting projects.
            </p>
            <Button variant="cyber" size="lg" asChild>
              <a href="#contact">Let's Work Together</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};