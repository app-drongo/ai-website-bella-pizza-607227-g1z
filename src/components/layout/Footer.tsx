'use client';

import React from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChefHat, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const navigate = useSmartNavigation();

  const footerConfig = {
    restaurantName: 'Bella Vista',
    tagline: 'Authentic Italian Cuisine',
    description:
      'Experience the finest Italian dining with our traditional recipes passed down through generations.',

    contact: {
      address: '123 Culinary Street, Food District, NY 10001',
      phone: '+1 (555) 123-4567',
      email: 'info@bellavista.com',
      hours: 'Mon-Sun: 11:00 AM - 11:00 PM',
    },

    sections: {
      company: [
        { label: 'About Us', href: '#hero' },
        { label: 'Menu', href: '#menu' },
        { label: 'Gallery', href: '#portfolio' },
      ],
      legal: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
      ],
    },

    socialLinks: [
      { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
      { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
      { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    ],

    copyright: '© 2024 Bella Vista Restaurant. All rights reserved.',
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Restaurant Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <ChefHat className="h-8 w-8 text-primary" />
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  <span data-editable="restaurantName">{footerConfig.restaurantName}</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="tagline">{footerConfig.tagline}</span>
                </p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              <span data-editable="description">{footerConfig.description}</span>
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {footerConfig.socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <button
                    key={index}
                    onClick={() => navigate(social.href)}
                    className="p-2 rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                    aria-label={social.label}
                    data-editable-href={`socialLinks.${index}.href`}
                    data-href={social.href}
                  >
                    <IconComponent className="h-5 w-5" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <span data-editable="contact.address">{footerConfig.contact.address}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <span data-editable="contact.phone">{footerConfig.contact.phone}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <span data-editable="contact.email">{footerConfig.contact.email}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <span data-editable="contact.hours">{footerConfig.contact.hours}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-6">
              {/* Company Section */}
              <div>
                <h5 className="text-sm font-medium text-foreground mb-2">Company</h5>
                <ul className="space-y-2">
                  {footerConfig.sections.company.map((link, index) => (
                    <li key={index}>
                      <button
                        onClick={() => navigate(link.href)}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                        data-editable-href={`sections.company.${index}.href`}
                        data-href={link.href}
                      >
                        <span data-editable={`sections.company.${index}.label`}>{link.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal Section */}
              <div>
                <h5 className="text-sm font-medium text-foreground mb-2">Legal</h5>
                <ul className="space-y-2">
                  {footerConfig.sections.legal.map((link, index) => (
                    <li key={index}>
                      <button
                        onClick={() => navigate(link.href)}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                        data-editable-href={`sections.legal.${index}.href`}
                        data-href={link.href}
                      >
                        <span data-editable={`sections.legal.${index}.label`}>{link.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <Separator className="mb-6" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            <span data-editable="copyright">{footerConfig.copyright}</span>
          </p>

          {/* Back to Top Button */}
          <button
            onClick={() => navigate('#hero')}
            className="text-sm text-primary hover:text-primary/80 transition-colors duration-200 flex items-center gap-1"
            data-editable-href="backToTop"
            data-href="#hero"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
