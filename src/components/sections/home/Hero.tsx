'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChefHat, Star, Clock, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface HeroConfig {
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  badge: string;
  rating: number;
  reviewCount: number;
  location: string;
  openHours: string;
}

const defaultConfig: HeroConfig = {
  title: 'Authentic Italian Pizza',
  subtitle: 'Crafted with Love, Served with Passion',
  description:
    'Experience the finest Italian cuisine with our wood-fired pizzas, made from traditional recipes passed down through generations. Every bite tells a story of authentic flavors and culinary excellence.',
  ctaText: 'View Menu',
  ctaHref: '#menu',
  secondaryCtaText: 'Make Reservation',
  secondaryCtaHref: '#contact',
  badge: 'Award Winning',
  rating: 4.9,
  reviewCount: 1250,
  location: 'Downtown Location',
  openHours: 'Open Daily 11AM - 11PM',
};

export default function Hero({ config = defaultConfig }: { config?: HeroConfig }) {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            className={`mb-6 transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20"
            >
              <ChefHat className="w-4 h-4 mr-2" />
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Title */}
          <div
            className={`mb-6 transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight">
              <span
                data-editable="title"
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              >
                {config.title}
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light">
              <span data-editable="subtitle">{config.subtitle}</span>
            </h2>
          </div>

          {/* Description */}
          <div
            className={`mb-8 transform transition-all duration-1000 delay-400 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>
          </div>

          {/* Rating and Info */}
          <div
            className={`mb-10 transform transition-all duration-1000 delay-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">{renderStars(config.rating)}</div>
                <span className="font-medium text-foreground">{config.rating}</span>
                <span>({config.reviewCount.toLocaleString()} reviews)</span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span data-editable="location">{config.location}</span>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span data-editable="openHours">{config.openHours}</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transform transition-all duration-1000 delay-700 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <Button
              size="lg"
              className="px-8 py-6 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              onClick={() => navigate(config.ctaHref)}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transform hover:scale-105 transition-all duration-200"
              onClick={() => navigate(config.secondaryCtaHref)}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`mt-16 transform transition-all duration-1000 delay-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <span className="text-sm">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
                <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Pizza Icons */}
      <div className="absolute top-1/4 left-8 w-8 h-8 text-primary/20 animate-bounce delay-500">
        <ChefHat className="w-full h-full" />
      </div>
      <div className="absolute top-1/3 right-12 w-6 h-6 text-accent/30 animate-bounce delay-1000">
        <Star className="w-full h-full" />
      </div>
      <div className="absolute bottom-1/4 left-16 w-10 h-10 text-primary/15 animate-bounce delay-1500">
        <ChefHat className="w-full h-full" />
      </div>
    </section>
  );
}
