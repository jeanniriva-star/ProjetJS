import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  const quickLinks = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'À propos', href: '#a-propos' },
    { label: 'Formations', href: '#formations' },
    { label: 'Services', href: '#services' }
  ];

  const services = [
    { label: 'Centre de Formation', href: '#services' },
    { label: 'Cabinet de Conseil', href: '#services' },
    { label: 'Certification', href: '#services' },
    { label: 'Accompagnement RH', href: '#services' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' }
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">SPRAY_INFO</h3>
            <p className="text-white/80 mb-6">
              Centre de formation et cabinet de conseil spécialisé dans le développement 
              des compétences professionnelles.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-white/80">
                <MapPin size={16} className="mr-2" />
                <span className="text-sm">123 Rue de la Formation, 75001 Paris</span>
              </div>
              <div className="flex items-center text-white/80">
                <Phone size={16} className="mr-2" />
                <span className="text-sm">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center text-white/80">
                <Mail size={16} className="mr-2" />
                <span className="text-sm">contact@spray-info.fr</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Nos Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Suivez-nous</h4>
            <p className="text-white/80 mb-4 text-sm">
              Restez informé de nos dernières formations et actualités.
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-l-lg text-white placeholder-white/60 focus:outline-none focus:bg-white/20"
                />
                <button className="px-4 py-2 bg-accent-red hover:bg-accent-red/90 rounded-r-lg transition-colors duration-200">
                  <Mail size={16} />
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/80 text-sm mb-4 md:mb-0">
              © 2024 SPRAY_INFO. Tous droits réservés.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                Mentions légales
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                Politique de confidentialité
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};