import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Home, User, Briefcase, FileText, MessageSquare, Github } from 'lucide-react';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'socials', label: 'Socials', icon: Github },
    { id: 'contact', label: 'Contact', icon: MessageSquare },
  ];

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 hidden lg:block">
        <div className="cyber-glass px-6 py-3 rounded-full">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`
                      flex items-center gap-2 px-4 py-2 rounded-full font-spartan font-medium transition-all duration-300
                      ${activeSection === item.id 
                        ? 'bg-primary/20 text-primary shadow-glow-primary' 
                        : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Button */}
      <div className="fixed top-6 right-6 z-50 lg:hidden">
        <Button
          variant="glass"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="cyber-glass w-12 h-12"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu */}
          <div className="absolute top-20 right-6 cyber-glass p-6 rounded-xl min-w-[200px]">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-lg font-spartan font-medium transition-all duration-300
                        ${activeSection === item.id 
                          ? 'bg-primary/20 text-primary shadow-glow-primary' 
                          : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* Logo/Brand */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => scrollToSection('home')}
          className="cyber-glass px-4 py-2 rounded-full hover:scale-105 transition-transform"
        >
          <span className="font-spartan font-black text-lg text-glow-primary">
            Faiz
          </span>
        </button>
      </div>
    </>
  );
};