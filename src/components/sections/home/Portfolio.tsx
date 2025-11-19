'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChefHat, Clock, Users, Star, Filter, Grid3X3, List } from 'lucide-react';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  details: {
    servingTime: string;
    servings: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    rating: number;
  };
  tags: string[];
}

const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    title: 'Margherita Supreme',
    category: 'Pizza',
    image: '/api/placeholder/400/300',
    description:
      'Classic Italian pizza with fresh mozzarella, basil, and our signature tomato sauce',
    details: {
      servingTime: '15 mins',
      servings: 2,
      difficulty: 'Easy',
      rating: 4.9,
    },
    tags: ['Vegetarian', 'Classic', 'Popular'],
  },
  {
    id: '2',
    title: 'Truffle Mushroom Delight',
    category: 'Pizza',
    image: '/api/placeholder/400/300',
    description: 'Gourmet pizza topped with wild mushrooms, truffle oil, and aged parmesan',
    details: {
      servingTime: '18 mins',
      servings: 2,
      difficulty: 'Medium',
      rating: 4.8,
    },
    tags: ['Gourmet', 'Vegetarian', 'Premium'],
  },
  {
    id: '3',
    title: 'Pepperoni Perfection',
    category: 'Pizza',
    image: '/api/placeholder/400/300',
    description: 'Traditional pepperoni pizza with extra cheese and our special herb blend',
    details: {
      servingTime: '12 mins',
      servings: 3,
      difficulty: 'Easy',
      rating: 4.7,
    },
    tags: ['Classic', 'Popular', 'Meat'],
  },
  {
    id: '4',
    title: 'Mediterranean Garden',
    category: 'Pizza',
    image: '/api/placeholder/400/300',
    description: 'Fresh vegetables, olives, feta cheese, and Mediterranean herbs',
    details: {
      servingTime: '16 mins',
      servings: 2,
      difficulty: 'Medium',
      rating: 4.6,
    },
    tags: ['Healthy', 'Vegetarian', 'Mediterranean'],
  },
  {
    id: '5',
    title: 'BBQ Chicken Supreme',
    category: 'Pizza',
    image: '/api/placeholder/400/300',
    description: 'Smoky BBQ sauce, grilled chicken, red onions, and cilantro',
    details: {
      servingTime: '20 mins',
      servings: 3,
      difficulty: 'Medium',
      rating: 4.8,
    },
    tags: ['BBQ', 'Chicken', 'Popular'],
  },
  {
    id: '6',
    title: 'Seafood Deluxe',
    category: 'Pizza',
    image: '/api/placeholder/400/300',
    description: 'Premium seafood selection with garlic, herbs, and white sauce',
    details: {
      servingTime: '22 mins',
      servings: 2,
      difficulty: 'Hard',
      rating: 4.9,
    },
    tags: ['Seafood', 'Premium', 'Gourmet'],
  },
];

const categories = ['All', 'Pizza', 'Gourmet', 'Classic'];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = portfolioData.filter(
    item =>
      selectedCategory === 'All' ||
      item.category === selectedCategory ||
      item.tags.includes(selectedCategory)
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Hard':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ChefHat className="h-8 w-8 text-primary" />
            <Badge variant="outline" className="text-sm">
              <span data-editable="badge">Our Signature Creations</span>
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Culinary Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">
              Discover our masterfully crafted pizzas, each recipe perfected through years of
              culinary expertise. From classic favorites to innovative gourmet creations, every dish
              tells a story of passion and flavor.
            </span>
          </p>
        </div>

        {/* Filters and View Toggle */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="transition-all duration-200"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div
          className={`grid gap-8 ${
            viewMode === 'grid'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-4xl mx-auto'
          }`}
        >
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className={`group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                viewMode === 'list' ? 'flex flex-col sm:flex-row overflow-hidden' : ''
              }`}
              onClick={() => setSelectedItem(item)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`relative overflow-hidden ${
                  viewMode === 'list' ? 'sm:w-1/3 h-48 sm:h-auto' : 'h-64'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <Badge className={getDifficultyColor(item.details.difficulty)}>
                    {item.details.difficulty}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 text-white px-2 py-1 rounded-full text-sm">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  {item.details.rating}
                </div>
              </div>

              <CardContent
                className={`p-6 ${viewMode === 'list' ? 'sm:w-2/3 flex flex-col justify-between' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-xs">
                      {item.category}
                    </Badge>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {item.details.servingTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {item.details.servings}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredItems.length}</span> of{' '}
            <span className="font-semibold text-foreground">{portfolioData.length}</span> creations
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-card border rounded-2xl p-8 max-w-2xl mx-auto">
            <ChefHat className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">
              <span data-editable="ctaTitle">Ready to Taste Perfection?</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              <span data-editable="ctaDescription">
                Experience these culinary masterpieces at our restaurant. Each pizza is crafted with
                passion and served with pride.
              </span>
            </p>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <span data-editable="ctaButton">View Full Menu</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Modal for detailed view would go here if needed */}
    </section>
  );
}
