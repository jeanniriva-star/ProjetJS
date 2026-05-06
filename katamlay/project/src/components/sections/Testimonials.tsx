import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Card } from '../ui/Card';
import { Testimonial } from '../../types';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Marie Dubois',
      role: 'Développeuse Web',
      message: 'Excellente formation qui m\'a permis de développer mes compétences et d\'évoluer professionnellement.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
      rating: 5
    },
    {
      id: '2',
      name: 'Jean Martin',
      role: 'Chef de Projet',
      message: 'L\'accompagnement personnalisé et la qualité des formateurs font la différence.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
      rating: 5
    },
    {
      id: '3',
      name: 'Sophie Laurent',
      role: 'Marketing Manager',
      message: 'Formation très complète avec un suivi post-formation exceptionnel.',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg',
      rating: 5
    },
    {
      id: '4',
      name: 'Pierre Lefebvre',
      role: 'Data Analyst',
      message: 'Contenu actualisé et méthodes pédagogiques innovantes. Je recommande vivement.',
      image: 'https://images.pexels.com/photos/927022/pexels-photo-927022.jpeg',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={`${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section id="témoignages" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Témoignages
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Découvrez les retours de nos apprenants déjà certifiés
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="flex justify-center">
            <Card className="p-8 w-full max-w-2xl">
              <div className="text-center">
                <Quote size={48} className="mx-auto text-primary mb-6 opacity-20" />
                
                <div className="mb-6">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                  />
                  <div className="flex justify-center mb-3">
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>
                </div>

                <blockquote className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-6 italic">
                  "{testimonials[currentIndex].message}"
                </blockquote>

                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-primary">
                    {testimonials[currentIndex].role}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Navigation */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-200"
          >
            <ChevronLeft size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-200"
          >
            <ChevronRight size={24} className="text-gray-600 dark:text-gray-400" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* All testimonials preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className={`p-4 cursor-pointer transition-all duration-200 ${
                index === currentIndex ? 'ring-2 ring-primary' : ''
              }`}
              hover
              onClick={() => setCurrentIndex(index)}
            >
              <div className="text-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mx-auto mb-2 object-cover"
                />
                <div className="font-medium text-sm text-gray-900 dark:text-white">
                  {testimonial.name}
                </div>
                <div className="text-xs text-primary">
                  {testimonial.role}
                </div>
                <div className="flex justify-center mt-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};