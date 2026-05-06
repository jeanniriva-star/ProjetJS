import React, { useState } from 'react';
import { Clock, BarChart, Eye } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Formation } from '../../types';

export const Formations: React.FC = () => {
  const [filter, setFilter] = useState<'Tous' | 'Débutant' | 'Intermédiaire' | 'Avancé'>('Tous');

  const formations: Formation[] = [
    {
      id: '1',
      title: 'Formation Développement Web',
      duration: '6 mois',
      level: 'Débutant',
      description: 'Apprenez les bases du développement web moderne',
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg'
    },
    {
      id: '2',
      title: 'Formation Marketing Digital',
      duration: '4 mois',
      level: 'Intermédiaire',
      description: 'Maîtrisez les stratégies de marketing digital',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg'
    },
    {
      id: '3',
      title: 'Formation Data Science',
      duration: '8 mois',
      level: 'Avancé',
      description: 'Explorez le monde de la science des données',
      image: 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg'
    },
    {
      id: '4',
      title: 'Formation UX/UI Design',
      duration: '5 mois',
      level: 'Intermédiaire',
      description: 'Créez des expériences utilisateur exceptionnelles',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg'
    },
    {
      id: '5',
      title: 'Formation Cybersécurité',
      duration: '7 mois',
      level: 'Avancé',
      description: 'Protégez les systèmes informatiques',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
    },
    {
      id: '6',
      title: 'Formation Gestion de Projet',
      duration: '3 mois',
      level: 'Débutant',
      description: 'Apprenez les méthodologies de gestion de projet',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg'
    }
  ];

  const filteredFormations = filter === 'Tous' 
    ? formations 
    : formations.filter(formation => formation.level === filter);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Débutant':
        return 'bg-accent-green/20 text-accent-green';
      case 'Intermédiaire':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Avancé':
        return 'bg-accent-red/20 text-accent-red';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="formations" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Nos Formations
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Développez vos compétences avec nos programmes de formation adaptés à tous les niveaux
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {['Tous', 'Débutant', 'Intermédiaire', 'Avancé'].map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level as any)}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                filter === level
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Formations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFormations.map((formation) => (
            <Card key={formation.id} className="overflow-hidden" hover>
              <div className="relative h-48">
                <img
                  src={formation.image}
                  alt={formation.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(formation.level)}`}>
                    {formation.level}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {formation.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {formation.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-gray-500 dark:text-gray-400">
                    <Clock size={16} className="mr-1" />
                    <span className="text-sm">{formation.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-500 dark:text-gray-400">
                    <BarChart size={16} className="mr-1" />
                    <span className="text-sm">{formation.level}</span>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  icon={Eye}
                  className="w-full"
                >
                  Voir les détails
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};