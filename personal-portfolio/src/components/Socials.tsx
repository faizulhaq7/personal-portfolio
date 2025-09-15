import React from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Code, Trophy, ExternalLink } from 'lucide-react';

interface SocialLinkProps {
  name: string;
  url: string;
  icon: React.ReactNode;
  description: string;
  color: string;
  stats?: string;
}

const SocialCard = ({ name, url, icon, description, color, stats }: SocialLinkProps) => (
  <div className="group cyber-glass p-6 hover:scale-105 transition-all duration-500">
    <div className="flex items-start gap-4">
      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      
      {/* Content */}
      <div className="flex-1">
        <h3 className="text-xl font-spartan font-bold text-foreground mb-2">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3">
          {description}
        </p>
        {stats && (
          <p className="text-xs text-primary font-spartan font-semibold mb-3">
            {stats}
          </p>
        )}
        <Button 
          variant="glass" 
          size="sm" 
          className="group-hover:text-primary transition-colors"
          asChild
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4" />
            Visit Profile
          </a>
        </Button>
      </div>
    </div>
  </div>
);

export const Socials = () => {
  const socialLinks: SocialLinkProps[] = [
    {
      name: "GitHub",
      url: "https://github.com/faizulhaq7",
      icon: <Github className="w-6 h-6 text-white" />,
      description: "Open source contributions, personal projects, and code repositories.",
      color: "bg-gradient-to-br from-primary/20 to-primary/10",
      stats: "20+ Repositories • 50+ Contributions"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/faizulhaq7",
      icon: <Linkedin className="w-6 h-6 text-white" />,
      description: "Professional network, career updates, and industry connections.",
      color: "bg-gradient-to-br from-secondary/20 to-secondary/10",
      stats: "500+ Connections • Tech Industry"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/faizulhaq7",
      icon: <Code className="w-6 h-6 text-white" />,
      description: "Competitive programming solutions and algorithm practice.",
      color: "bg-gradient-to-br from-accent/20 to-accent/10",
      stats: "200+ Problems Solved • 100 Days Badge"
    },
    {
      name: "GeeksforGeeks",
      url: "https://auth.geeksforgeeks.org/user/faizulhaq7",
      icon: <Trophy className="w-6 h-6 text-white" />,
      description: "Technical articles, coding challenges, and programming tutorials.",
      color: "bg-gradient-to-br from-primary/20 to-accent/10",
      stats: "Active Contributor • 50+ Probles Solved"
    }
  ];

  return (
    <section id="socials" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(45deg, hsl(var(--primary)) 0%, transparent 30%),
            linear-gradient(-45deg, hsl(var(--secondary)) 0%, transparent 30%),
            linear-gradient(135deg, hsl(var(--accent)) 0%, transparent 30%)
          `
        }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 cyber-glass px-6 py-3 rounded-full mb-6">
            <Github className="w-5 h-5 text-primary" />
            <span className="font-spartan font-semibold text-primary">Social Presence</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-spartan font-black text-glow-primary mb-6">
            CONNECT WITH <span className="text-glow-secondary">ME</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Follow my journey across different platforms where I share code, insights, 
            and connect with the developer community.
          </p>
        </div>
        
        {/* Social Links Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialLinks.map((social, index) => (
            <div 
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <SocialCard {...social} />
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="cyber-glass p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-spartan font-bold text-glow-accent mb-4">
              Let's Build Together
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm always open to collaborating on interesting projects and contributing to open source.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="cyber" size="lg" asChild>
                <a href="https://github.com/faizulhaq7" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                  Follow on GitHub
                </a>
              </Button>
              <Button variant="cyber-secondary" size="lg" asChild>
                <a href="https://linkedin.com/in/faizulhaq7" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="cyber-glass p-6 text-center">
            <div className="text-3xl font-spartan font-black text-glow-primary mb-2">300+</div>
            <div className="text-sm text-muted-foreground">Hours of Development</div>
          </div>
          <div className="cyber-glass p-6 text-center">
            <div className="text-3xl font-spartan font-black text-glow-secondary mb-2">10+</div>
            <div className="text-sm text-muted-foreground">Tech Stacks</div>
          </div>
          <div className="cyber-glass p-6 text-center">
            <div className="text-3xl font-spartan font-black text-glow-accent mb-2">8000+</div>
            <div className="text-sm text-muted-foreground">LinkedIn Followers</div>
          </div>
          <div className="cyber-glass p-6 text-center">
            <div className="text-3xl font-spartan font-black text-glow-primary mb-2">10+</div>
            <div className="text-sm text-muted-foreground">Hackathons</div>
          </div>
        </div>
      </div>
    </section>
  );
};