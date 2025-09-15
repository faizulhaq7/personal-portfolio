import React from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Resume } from '@/components/Resume';
import { Socials } from '@/components/Socials';
import { Contact } from '@/components/Contact';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Sections */}
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <Projects />
        
        <Resume />
        
        <Socials />
        
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="py-8 border-t border-border/20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground font-spartan">
            © 2025 Faiz Ul Haq. Built with React, TypeScript & Tailwind CSS. 
            <span className="text-primary"> Made with ❤️ in India</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
