import { Phone, Mail, MapPin, Shield, Clock, Award } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black border-t border-white/10 py-16">
      <div className="w-full px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-heading font-bold text-xl mb-4">
              Refresh! Renew!
            </h3>
            <p className="text-brand-gray body-small mb-6">
              Hamilton's trusted general contractor for quality renovations, additions, and home improvements.
            </p>
            <div className="flex items-center gap-2 text-brand-lime">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium">Licensed & Insured</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                'Kitchen Renovations',
                'Bathroom Renovations',
                'Basement Finishing',
                'Home Additions',
                'Deck Construction',
                'Full Home Renovations',
              ].map((service) => (
                <li key={service}>
                  <span className="text-brand-gray body-small hover:text-white transition-colors cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Service Areas
            </h4>
            <ul className="space-y-2">
              {[
                'Hamilton',
                'Ancaster',
                'Dundas',
                'Stoney Creek',
                'Flamborough',
                'Binbrook',
                'Waterdown',
              ].map((area) => (
                <li key={area}>
                  <span className="text-brand-gray body-small">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <div className="space-y-4">
              <a 
                href="tel:9055550142"
                className="flex items-center gap-3 text-white hover:text-brand-lime transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span className="body-small">(905) 555-0142</span>
              </a>
              <a 
                href="mailto:hello@refreshrenew.ca"
                className="flex items-center gap-3 text-white hover:text-brand-lime transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span className="body-small">hello@refreshrenew.ca</span>
              </a>
              <div className="flex items-start gap-3 text-brand-gray">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="body-small">
                  Serving Hamilton &<br />Golden Horseshoe Area
                </span>
              </div>
              <div className="flex items-center gap-3 text-brand-gray">
                <Clock className="w-5 h-5" />
                <span className="body-small">Mon–Fri: 7am–6pm<br />Sat: 8am–4pm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 py-8 border-t border-b border-white/10 mb-8">
          <div className="flex items-center gap-2 text-brand-gray">
            <Shield className="w-5 h-5 text-brand-lime" />
            <span className="text-sm">Licensed & Insured</span>
          </div>
          <div className="flex items-center gap-2 text-brand-gray">
            <Award className="w-5 h-5 text-brand-lime" />
            <span className="text-sm">15+ Years Experience</span>
          </div>
          <div className="flex items-center gap-2 text-brand-gray">
            <Clock className="w-5 h-5 text-brand-lime" />
            <span className="text-sm">On-Time Guarantee</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-brand-gray text-sm">
            © {currentYear} Refresh! Renew! General Contracting. All rights reserved.
          </p>
          <p className="text-brand-gray/60 text-xs mt-2">
            Fully licensed and insured. Compliant with City of Hamilton Building Department requirements.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
