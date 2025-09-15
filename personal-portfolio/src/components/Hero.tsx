import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Code2, Brain, Users, Award } from 'lucide-react';
import heroBackground from '@/assets/cyberpunk-hero-bg.jpg';

// Floating background elements for cyberpunk atmosphere
const FloatingElement = ({ delay = 0, size = 100, position = { x: 0, y: 0 } }) => (
  <div
    className="absolute opacity-10 animate-pulse float-animation"
    style={{
      left: `${position.x}%`,
      top: `${position.y}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDelay: `${delay}s`,
    }}
  >
    <div className="w-full h-full border border-primary rotate-45 bg-gradient-cyber-radial"></div>
  </div>
);

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Parallax mouse effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const titles = ['Frontend Developer', 'Python and AI Developer', 'Prompt Engineer', 'DSA using C++ and Java', 'MySQL Expert'];
  const [currentTitle, setCurrentTitle] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typewriter effect for titles
  useEffect(() => {
    const currentFullTitle = titles[currentTitle];
    let currentIndex = 0;
    
    setIsTyping(true);
    setDisplayedText('');
    
    const typeInterval = setInterval(() => {
      if (currentIndex <= currentFullTitle.length) {
        setDisplayedText(currentFullTitle.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        
        // Wait before starting next title
        setTimeout(() => {
          setCurrentTitle((prev) => (prev + 1) % titles.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, [currentTitle]);

  // Skills data
  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React', 'NodeJS', 'Git', 'GitHub',
    'English (C1 Advanced)', 'Hindi (Native)', 'TypeScript',
    'DSA', 'OOPs', 'DBMS', 'Computer Networks', 'Machine Learning', 'Operating Systems',
    'Linux', 'AWS', 'GCP'
  ];

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-background/60"></div>
      {/* Animated Background Elements */}
      <FloatingElement delay={0} size={120} position={{ x: 10, y: 20 }} />
      <FloatingElement delay={2} size={80} position={{ x: 85, y: 15 }} />
      <FloatingElement delay={4} size={100} position={{ x: 15, y: 80 }} />
      <FloatingElement delay={1} size={60} position={{ x: 80, y: 75 }} />
      
      {/* Parallax Background Grid */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
          backgroundImage: `
            linear-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary) / 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
            <div className="space-y-6">
              
              {/* Greeting */}
              <div className="text-lg text-muted-foreground font-spartan font-medium">
                Hello, I'm
              </div>
              
              {/* Name with Glow Effect */}
              <h1 className="text-6xl lg:text-8xl font-spartan font-black text-glow-primary mb-4">
                FAIZ
                <br />
                <span className="text-glow-secondary">UL HAQ</span>
              </h1>
              
              {/* Animated Title with Typewriter Effect */}
              <div className="h-16 flex items-center justify-center lg:justify-start">
                <p className="text-2xl lg:text-3xl font-spartan font-semibold text-glow-accent">
                  {displayedText}
                  {isTyping && <span className="animate-pulse">|</span>}
                </p>
              </div>
              
              {/* Horizontal Scrolling Skills */}
              <div className="w-full overflow-x-auto overflow-y-hidden py-4 scrollbar-hide">
                <div className="flex space-x-6 animate-scroll-horizontal">
                  {[...skills, ...skills].map((skill, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 cyber-glass px-4 py-2 rounded-full"
                    >
                      <span className="text-sm font-spartan font-medium text-primary whitespace-nowrap">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* College Info */}
              <p className="text-lg text-muted-foreground font-spartan max-w-md mx-auto lg:mx-0">
                Computer Science Student at{' '}
                <span className="text-primary">Noida Institute of Engineering and Technology</span>, 
                Greater Noida
              </p>
              
              {/* Quick Stats */}
              <div className="w-full overflow-x-auto overflow-y-hidden my-8 scrollbar-hide">
                <div className="flex gap-4 min-w-max">
                  <div className="cyber-glass p-4 text-center flex-shrink-0 w-40">
                    <Code2 className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Python Expert</div>
                  </div>
                  <div className="cyber-glass p-4 text-center flex-shrink-0 w-40">
                    <Brain className="w-8 h-8 text-secondary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">AI Enthusiast</div>
                  </div>
                  <div className="cyber-glass p-4 text-center flex-shrink-0 w-40">
                    <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Team Player</div>
                  </div>
                  <div className="cyber-glass p-4 text-center flex-shrink-0 w-40">
                    <Award className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-sm text-muted-foreground">Problem Solver</div>
                  </div>
                </div>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="cyber" size="lg" className="pulse-glow" asChild>
                  <a href="#projects">View My Work</a>
                </Button>
                <Button variant="glass" size="lg" asChild>
                  <a href="#resume">Download Resume</a>
                </Button>
              </div>
              
              {/* Social Links */}
              <div className="flex gap-4 justify-center lg:justify-start pt-6">
                <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform" asChild>
                  <a href="https://github.com/faizulhaq7" target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform" asChild>
                  <a href="https://linkedin.com/in/faizulhaq7" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Right Content - Profile Image Placeholder */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Profile Image Container */}
              <div className="w-80 h-80 lg:w-96 lg:h-96 cyber-glass rounded-full p-8 pulse-glow">
                <div className="w-full h-full bg-gradient-cyber rounded-full flex items-center justify-center overflow-hidden">
                  {/* Placeholder for passport-sized profile photo */}
                  <img 
                    src="/id.png" 
                    alt="Faiz Ul Haq - Profile Photo" 
                    className="w-full h-full rounded-full object-cover border-2 border-primary/20"
                  />
                </div>
              </div>
              
              {/* Floating Skill Badges */}
              <div 
                className="absolute -top-1 -left-4 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '0.5s' }}
              >
                <span className="text-sm font-spartan font-semibold text-primary">Python</span>
              </div>
              <div 
                className="absolute -bottom-1 -right-4 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '1s' }}
              >
                <span className="text-sm font-spartan font-semibold text-secondary">React</span>
              </div>
              <div 
                className="absolute top-2/4 -right-8 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '1.5s' }}
              >
                <span className="text-sm font-spartan font-semibold text-accent">C++</span>
              </div>
              <div 
                className="absolute -top-1 -right-0.5 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '2s' }}
              >
                <span className="text-sm font-spartan font-semibold text-primary">HTML</span>
              </div>
              <div 
                className="absolute -bottom-1 -left-4 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '2.5s' }}
              >
                <span className="text-sm font-spartan font-semibold text-secondary">CSS</span>
              </div>
              <div 
                className="absolute top-1/4 -left-12 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '3s' }}
              >
                <span className="text-sm font-spartan font-semibold text-accent">JavaScript</span>
              </div>
              <div 
                className="absolute top-1/2 -left-10 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '3s' }}
              >
                <span className="text-sm font-spartan font-semibold text-secondary">GitHub</span>
              </div>
              <div 
                className="absolute top-1/2 -left-10 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '3s' }}
              >
                <span className="text-sm font-spartan font-semibold text-secondary">MySQL</span>
              </div>
              <div 
                className="absolute top-1/4 -right-10 cyber-glass p-3 rounded-full animate-bounce"
                style={{ animationDelay: '3.5s' }}
              >
                <span className="text-sm font-spartan font-semibold text-primary">TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};