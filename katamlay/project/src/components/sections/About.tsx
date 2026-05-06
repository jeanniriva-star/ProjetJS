import React, { useState } from 'react';
import { Calendar, Users, Award, Building } from 'lucide-react';
import { Card } from '../ui/Card';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'historique' | 'organigramme'>('historique');

  const timelineEvents = [
    {
      year: '2020',
      title: 'Création de SPRAY_INFO',
      description: 'Lancement de notre centre de formation spécialisé'
    },
    {
      year: '2021',
      title: 'Expansion des services',
      description: 'Ajout des services de conseil et accompagnement'
    },
    {
      year: '2022',
      title: 'Certification qualité',
      description: 'Obtention des certifications professionnelles'
    },
    {
      year: '2023',
      title: 'Partenariats stratégiques',
      description: 'Développement de notre réseau de partenaires'
    },
    {
      year: '2024',
      title: 'Innovation digitale',
      description: 'Lancement de nos formations en ligne'
    }
  ];

  const organigramme = [
    {
      role: 'Direction Générale',
      name: 'À définir',
      icon: Building,
      department: 'Direction'
    },
    {
      role: 'Responsable Formation',
      name: 'À définir',
      icon: Award,
      department: 'Formation'
    },
    {
      role: 'Responsable Conseil',
      name: 'À définir',
      icon: Users,
      department: 'Conseil'
    },
    {
      role: 'Coordinateur Pédagogique',
      name: 'À définir',
      icon: Calendar,
      department: 'Pédagogie'
    }
  ];

  return (
    <section id="a-propos" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            À propos de SPRAY_INFO
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Découvrez notre histoire et notre équipe dédiée à votre réussite professionnelle
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-1 shadow-lg">
            <button
              onClick={() => setActiveTab('historique')}
              className={`px-6 py-3 rounded-md font-medium transition-colors duration-200 ${
                activeTab === 'historique'
                  ? 'bg-primary text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Historique
            </button>
            <button
              onClick={() => setActiveTab('organigramme')}
              className={`px-6 py-3 rounded-md font-medium transition-colors duration-200 ${
                activeTab === 'organigramme'
                  ? 'bg-primary text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Organigramme
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[400px]">
          {activeTab === 'historique' && (
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary hidden md:block"></div>
              
              <div className="space-y-8">
                {timelineEvents.map((event, index) => (
                  <div
                    key={event.year}
                    className={`flex flex-col md:flex-row items-center ${
                      index % 2 === 0 ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    <div className="flex-1 md:w-1/2">
                      <Card className="p-6" hover>
                        <div className="text-center md:text-left">
                          <div className="text-2xl font-bold text-primary mb-2">
                            {event.year}
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            {event.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            {event.description}
                          </p>
                        </div>
                      </Card>
                    </div>
                    
                    <div className="relative flex items-center justify-center w-8 h-8 md:w-12 md:h-12 mx-4 my-4 md:my-0">
                      <div className="w-4 h-4 md:w-6 md:h-6 bg-primary rounded-full border-4 border-white dark:border-gray-900 shadow-lg"></div>
                    </div>
                    
                    <div className="flex-1 md:w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'organigramme' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {organigramme.map((person, index) => {
                const IconComponent = person.icon;
                return (
                  <Card key={index} className="p-6 text-center" hover>
                    <div className="flex justify-center mb-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconComponent size={32} className="text-primary" />
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {person.role}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      {person.name}
                    </p>
                    <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
                      {person.department}
                    </span>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};