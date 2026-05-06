import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Card } from '../ui/Card';
import { Partner } from '../../types';

export const Partners: React.FC = () => {
  const partners: Partner[] = [
    {
      id: '1',
      name: 'Partenaire Technologique A',
      logo: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg'
    },
    {
      id: '2',
      name: 'Partenaire Formation B',
      logo: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg'
    },
    {
      id: '3',
      name: 'Partenaire Conseil C',
      logo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg'
    },
    {
      id: '4',
      name: 'Partenaire Industrie D',
      logo: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg'
    },
    {
      id: '5',
      name: 'Partenaire Innovation E',
      logo: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg'
    },
    {
      id: '6',
      name: 'Partenaire Digital F',
      logo: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg'
    }
  ];

  return (
    <section id="partenaires" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Nos Partenaires
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Nous collaborons avec des entreprises de référence pour vous offrir les meilleures opportunités
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner) => (
            <Card
              key={partner.id}
              className="p-6 flex flex-col items-center justify-center h-32 group relative overflow-hidden"
              hover
            >
              {/* Background image with overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                style={{ backgroundImage: `url(${partner.logo})` }}
              ></div>
              
              <div className="relative z-10 text-center">
                <div className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {partner.name}
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                  <ExternalLink size={24} className="text-white" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Partnership Benefits */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary">50+</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Partenaires Actifs
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Un réseau étendu de partenaires de confiance
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-accent-red">95%</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Taux de Placement
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Excellent taux de placement grâce à nos partenaires
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-accent-green">24/7</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Support Continu
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Accompagnement permanent avec notre réseau
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};