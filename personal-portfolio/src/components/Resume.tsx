import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Download, Eye, FileText, Briefcase } from 'lucide-react';

export const Resume = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // TODO: Replace with actual resume PDF path
  const resumeUrl = "/FaizUlHaq_Resume.pdf";

  const handleDownload = () => {
    // TODO: Implement actual resume download
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'FaizUlHaq_Resume.pdf';
    link.click();
  };

  const handlePreview = () => {
    setIsPreviewOpen(true);
  };

  return (
    <section id="resume" className="py-20 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-cyber-radial animate-pulse" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 cyber-glass px-6 py-3 rounded-full mb-6">
            <FileText className="w-5 h-5 text-primary" />
            <span className="font-spartan font-semibold text-primary">Professional Profile</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-spartan font-black text-glow-primary mb-6">
            MY <span className="text-glow-secondary">RESUME</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Download my complete professional resume or preview it online to learn more 
            about my experience, skills, and accomplishments.
          </p>
        </div>
        
        {/* Resume Preview Card */}
        <div className="max-w-4xl mx-auto">
          <div className="cyber-glass p-8 text-center">
            {/* Resume Icon */}
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-cyber rounded-xl flex items-center justify-center pulse-glow">
              <Briefcase className="w-12 h-12 text-background" />
            </div>
            
            <h3 className="text-3xl font-spartan font-bold text-glow-accent mb-4">
              Professional Resume
            </h3>
            
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get insights into my professional journey, technical skills, project experience, 
              and educational background. Updated regularly with latest achievements.
            </p>
            
            {/* Resume Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="cyber-glass p-4">
                <div className="text-2xl font-spartan font-black text-primary mb-1">5000+</div>
                <div className="text-xs text-muted-foreground">Lines of code written</div>
              </div>
              <div className="cyber-glass p-4">
                <div className="text-2xl font-spartan font-black text-secondary mb-1">10+</div>
                <div className="text-xs text-muted-foreground">Projects Completed</div>
              </div>
              <div className="cyber-glass p-4">
                <div className="text-2xl font-spartan font-black text-accent mb-1">200+</div>
                <div className="text-xs text-muted-foreground">Problems Solved</div>
              </div>
              <div className="cyber-glass p-4">
                <div className="text-2xl font-spartan font-black text-primary mb-1">B.Tech</div>
                <div className="text-xs text-muted-foreground">Computer Science</div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="cyber" 
                size="lg" 
                className="pulse-glow"
                asChild
              >
                <a href="/FaizUlHaq_Resume.pdf" download="FaizUlHaq_Resume.pdf">
                  <Download className="w-5 h-5" />
                  Download Resume
                </a>
              </Button>
              
              <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
                <DialogTrigger asChild>
                  <Button variant="glass" size="lg">
                    <Eye className="w-5 h-5" />
                    Preview Online
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl h-[80vh] cyber-glass">
                  <DialogHeader>
                    <DialogTitle className="font-spartan text-glow-primary">
                      Resume Preview - Faiz Ul Haq
                    </DialogTitle>
                  </DialogHeader>
                  <div className="flex-1 bg-background rounded-lg p-4">
                    {/* TODO: Replace with actual PDF viewer */}
                    <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-primary/20 rounded-lg">
                      <iframe
                        src="/FaizUlHaq_Resume.pdf"
                        className="w-full h-full rounded-lg"
                        title="Resume Preview - Faiz Ul Haq"
                      />
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
        
        {/* Key Highlights */}
        <div className="mt-16 max-w-6xl mx-auto">
          <h3 className="text-2xl font-spartan font-bold text-center text-glow-primary mb-8">
            Key Highlights
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="cyber-glass p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-spartan font-semibold text-foreground mb-2">
                Technical Expertise
              </h4>
              <p className="text-sm text-muted-foreground">
                Proficient in Python, C++, React, and modern web technologies with hands-on project experience.
              </p>
            </div>
            
            <div className="cyber-glass p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="font-spartan font-semibold text-foreground mb-2">
                Project Portfolio
              </h4>
              <p className="text-sm text-muted-foreground">
                Diverse range of projects from voice assistants to recommendation systems and web applications.
              </p>
            </div>
            
            <div className="cyber-glass p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Eye className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-spartan font-semibold text-foreground mb-2">
                Problem Solver
              </h4>
              <p className="text-sm text-muted-foreground">
                Strong analytical skills with experience in competitive programming and algorithm optimization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};