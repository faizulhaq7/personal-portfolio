import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, Send, MessageSquare, User, MapPin } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission logic
    console.log('Form submitted:', formData);
    // Reset form after submission
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-cyber-radial animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-cyber-radial animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 cyber-glass px-6 py-3 rounded-full mb-6">
            <MessageSquare className="w-5 h-5 text-primary" />
            <span className="font-spartan font-semibold text-primary">Get In Touch</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-spartan font-black text-glow-primary mb-6">
            LET'S <span className="text-glow-secondary">CONNECT</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to start your next project? I'm always excited to work on innovative solutions 
            and collaborate with amazing people.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="cyber-glass p-8">
              <h3 className="text-2xl font-spartan font-bold text-glow-accent mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 cyber-glass rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-spartan font-semibold text-foreground">Email</p>
                    <a 
                      href="mailto:imfaizulhaq@gmail.com" 
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      imfaizulhaq@gmail.com
                    </a>
                  </div>
                </div>
                
                {/* Phone */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 cyber-glass rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-spartan font-semibold text-foreground">Phone</p>
                    <a 
                      href="tel:+917753858243" 
                      className="text-muted-foreground hover:text-secondary transition-colors"
                    >
                      +91 775 3858 243
                    </a>
                  </div>
                </div>
                
                {/* Location */}
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 cyber-glass rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-spartan font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">
                      Greater Noida, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Contact Buttons */}
            <div className="space-y-4">
              <Button 
                variant="cyber" 
                size="lg" 
                className="w-full justify-start"
                asChild
              >
                <a href="mailto:imfaizulhaq@gmail.com">
                  <Mail className="w-5 h-5" />
                  Send Email
                </a>
              </Button>
              
              <Button 
                variant="cyber-secondary" 
                size="lg" 
                className="w-full justify-start"
                asChild
              >
                <a href="tel:+917753858243">
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="cyber-glass p-8">
            <h3 className="text-2xl font-spartan font-bold text-glow-primary mb-6">
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-spartan font-semibold text-foreground">
                  Your Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-12 cyber-glass border-primary/20 focus:border-primary bg-background/50 font-spartan"
                    required
                  />
                </div>
              </div>
              
              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-spartan font-semibold text-foreground">
                  Your Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-12 cyber-glass border-primary/20 focus:border-primary bg-background/50 font-spartan"
                    required
                  />
                </div>
              </div>
              
              {/* Message Field */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-spartan font-semibold text-foreground">
                  Your Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or just say hello..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="cyber-glass border-primary/20 focus:border-primary bg-background/50 font-spartan resize-none"
                  required
                />
              </div>
              
              {/* Submit Button */}
              <Button 
                type="button"
                variant="glow" 
                size="lg" 
                className="w-full"
                asChild
              >
                <a href={`mailto:imfaizulhaq@gmail.com?subject=Contact from Portfolio&body=Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`}>
                  <Send className="w-5 h-5" />
                  Send Message
                </a>
              </Button>
            </form>
          </div>
        </div>
        
        {/* Footer Note */}
        <div className="text-center mt-16">
          <div className="cyber-glass p-6 max-w-2xl mx-auto">
            <p className="text-muted-foreground">
              I typically respond within 24 hours. Let's build something amazing together! 🚀
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};