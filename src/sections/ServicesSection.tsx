import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChefHat, Bath, Home, TreePine } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  className?: string;
}

const ServicesSection = ({ className = '' }: ServicesSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(bandRef.current, 
          { x: '60vw', opacity: 1 }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(headlineRef.current, 
          { x: '18vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.05
        )
        .fromTo(listRef.current?.children || [], 
          { x: '10vw', opacity: 0 }, 
          { x: 0, opacity: 1, stagger: 0.02, ease: 'none' }, 
          0.1
        )
        .fromTo(ctaRef.current, 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.2
        )
        .fromTo(imageRef.current, 
          { scale: 1.08, x: '3vw' }, 
          { scale: 1, x: 0, ease: 'none' }, 
          0
        );

      // SETTLE (30-70%): hold position (implicit)

      // EXIT (70-100%)
      scrollTl
        .to(bandRef.current, { 
          x: '55vw', 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.7)
        .to(headlineRef.current, { 
          x: '12vw', 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.7)
        .to(listRef.current?.children || [], { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.7)
        .to(ctaRef.current, { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.75)
        .to(imageRef.current, { 
          scale: 1.05, 
          x: '-3vw', 
          ease: 'none' 
        }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  const services = [
    { icon: ChefHat, label: 'Kitchens & Bathrooms' },
    { icon: Home, label: 'Basement Finishing' },
    { icon: TreePine, label: 'Home Additions' },
    { icon: Bath, label: 'Decks & Exteriors' },
  ];

  const scrollToKitchens = () => {
    const element = document.getElementById('kitchens');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="services"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img 
          src="/images/services-kitchen.jpg" 
          alt="Contemporary kitchen renovation"
          className="w-full h-full object-cover image-cool-grade"
        />
      </div>

      {/* Right Black Band */}
      <div 
        ref={bandRef}
        className="absolute right-0 top-0 w-[62vw] h-full bg-brand-black diagonal-band-right"
        style={{ willChange: 'transform, opacity' }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-end">
        <div className="relative z-10 w-full px-6 lg:px-0 lg:pr-[7vw] text-right">
          {/* Headline */}
          <div ref={headlineRef} className="mb-12" style={{ willChange: 'transform, opacity' }}>
            <h2 className="heading-section text-white font-heading font-black uppercase">
              <span className="block">Full</span>
              <span className="block">Renovations</span>
            </h2>
            <h2 className="heading-section text-brand-lime font-heading font-black uppercase mt-2">
              <span className="block">Done Right</span>
            </h2>
          </div>

          {/* Service List */}
          <ul ref={listRef} className="space-y-4 mb-12">
            {services.map((service, index) => (
              <li 
                key={index} 
                className="flex items-center justify-end gap-3 text-white body-large"
                style={{ willChange: 'transform, opacity' }}
              >
                <span>{service.label}</span>
                <service.icon className="w-6 h-6 text-brand-lime" />
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button 
            ref={ctaRef}
            onClick={scrollToKitchens}
            className="btn-primary inline-flex"
            style={{ willChange: 'transform, opacity' }}
          >
            See Our Services
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
