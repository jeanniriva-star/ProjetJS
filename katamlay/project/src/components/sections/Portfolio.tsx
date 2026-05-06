import React, { useState } from 'react';
import { ExternalLink, Filter } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Project } from '../../types';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<'Tous' | 'Web' | 'Conseil' | 'Formation'>('Tous');

  const projects: Project[] = [
    {
      id: '1',
      title: 'Plateforme E-learning',
      category: 'Web',
      description: 'Développement d\'une plateforme de formation en ligne complète',
      image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg'
    },
    {
      id: '2',
      title: 'Transformation Digitale',
      category: 'Conseil',
      description: 'Accompagnement d\'une entreprise dans sa transformation digitale',
      image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg'
    },
    {
      id: '3',
      title: 'Programme de Certification',
      category: 'Formation',
      description: 'Création d\'un programme de certification en management',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg'
    },
    {
      id: '4',
      title: 'Application Mobile',
      category: 'Web',
      description: 'Développement d\'une application mobile de gestion',
      image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg'
    },
    {
      id: '5',
      title: 'Audit Organisationnel',
      category: 'Conseil',
      description: 'Audit complet des processus organisationnels',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg'
    },
    {
      id: '6',
      title: 'Formation Leadership',
      category: 'Formation',
      description: 'Programme de formation en leadership pour dirigeants',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg'
    }
  ];

  const filteredProjects = filter === 'Tous' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Web':
        return 'bg-primary/20 text-primary';
      case 'Conseil':
        return 'bg-accent-red/20 text-accent-red';
      case 'Formation':
        return 'bg-accent-green/20 text-accent-green';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Portfolio
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Découvrez nos réalisations et projets marquants
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {['Tous', 'Web', 'Conseil', 'Formation'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category as any)}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 flex items-center gap-2 ${
                filter === category
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Filter size={16} />
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden group" hover>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(project.category)}`}>
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={ExternalLink}
                  >
                    Voir
                  </Button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};