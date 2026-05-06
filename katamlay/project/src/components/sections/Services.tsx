import React from 'react';
import { GraduationCap, Users, BookOpen, TrendingUp, Award, Target } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const Services: React.FC = () => {
  const services = [
    {
      id: '1',
      title: 'Centre de Formation',
      description: 'Formations professionnelles certifiantes dans de nombreux domaines',
      icon: GraduationCap,
      category: 'formation',
      features: [
        'Formations certifiantes',
        'Accompagnement personnalisé',
        'Suivi post-formation',
        'Méthodes pédagogiques innovantes'
      ]
    },
    {
      id: '2',
      title: 'Formation en Entreprise',
      description: 'Solutions de formation sur-mesure adaptées à vos besoins',
      icon: BookOpen,
      category: 'formation',
      features: [
        'Formations sur-mesure',
        'Dans vos locaux',
        'Planification flexible',
        'Évaluation des compétences'
      ]
    },
    {
      id: '3',
      title: 'Cabinet de Conseil',
      description: 'Conseil stratégique et accompagnement dans vos projets',
      icon: Users,
      category: 'conseil',
      features: [
        'Audit et diagnostic',
        'Stratégie d\'entreprise',
        'Transformation digitale',
        'Optimisation des processus'
      ]
    },
    {
      id: '4',
      title: 'Accompagnement RH',
      description: 'Développement des compétences et gestion des talents',
      icon: TrendingUp,
      category: 'conseil',
      features: [
        'Gestion des talents',
        'Plan de développement',
        'Évaluation des compétences',
        'Coaching individuel'
      ]
    },
    {
      id: '5',
      title: 'Certification Qualité',
      description: 'Processus de certification et validation des compétences',
      icon: Award,
      category: 'formation',
      features: [
        'Certifications reconnues',
        'Validation des acquis',
        'Suivi qualité',
        'Reconnaissance professionnelle'
      ]
    },
    {
      id: '6',
      title: 'Conseil Stratégique',
      description: 'Accompagnement dans vos décisions stratégiques',
      icon: Target,
      category: 'conseil',
      features: [
        'Analyse stratégique',
        'Plan d\'action',
        'Accompagnement',
        'Mesure des résultats'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Des solutions complètes pour votre développement professionnel et organisationnel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.id} className="p-6 h-full flex flex-col" hover>
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                    service.category === 'formation' 
                      ? 'bg-primary/20 text-primary' 
                      : 'bg-accent-red/20 text-accent-red'
                  }`}>
                    <IconComponent size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                      service.category === 'formation'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-accent-red/20 text-accent-red'
                    }`}>
                      {service.category === 'formation' ? 'Formation' : 'Conseil'}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      <div className="w-2 h-2 bg-accent-green rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <Button 
                  variant={service.category === 'formation' ? 'primary' : 'secondary'}
                  className="w-full mt-auto"
                >
                  En savoir plus
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};