import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BasementsSectionProps {
  className?: string;
}

const BasementsSection = ({ className = '' }: BasementsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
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
          end: '+=125%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(bandRef.current, 
          { x: '-70vw', y: '-40vh', opacity: 1 }, 
          { x: 0, y: 0, ease: 'none' }, 
          0
        )
        .fromTo(headlineRef.current, 
          { y: '28vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.08
        )
        .fromTo(bodyRef.current, 
          { y: '10vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.12
        )
        .fromTo(ctaRef.current, 
          { y: '10vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.15
        )
        .fromTo(imageRef.current, 
          { scale: 1.1, y: '3vh' }, 
          { scale: 1, y: 0, ease: 'none' }, 
          0
        );

      // EXIT (70-100%)
      scrollTl
        .to(bandRef.current, { 
          x: '-45vw', 
          y: '-25vh', 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.7)
        .to(headlineRef.current, { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.7)
        .to(bodyRef.current, { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.75)
        .to(ctaRef.current, { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.75)
        .to(imageRef.current, { 
          scale: 1.06, 
          ease: 'none' 
        }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="basements"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img 
          src="/images/basement-living.jpg" 
          alt="Finished basement living area"
          className="w-full h-full object-cover image-cool-grade"
        />
      </div>

      {/* Top-Left Black Band */}
      <div 
        ref={bandRef}
        className="absolute left-0 top-0 w-[72vw] h-[72vh] bg-brand-black diagonal-band-top-left"
        style={{ willChange: 'transform, opacity' }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex items-start pt-[38vh]">
        <div className="relative z-10 w-full px-6 lg:px-0 lg:pl-[7vw]">
          {/* Headline */}
          <div ref={headlineRef} className="mb-8" style={{ willChange: 'transform, opacity' }}>
            <h2 className="heading-section text-white font-heading font-black uppercase">
              <span className="block">Basements</span>
            </h2>
            <h2 className="heading-section text-brand-lime font-heading font-black uppercase mt-2">
              <span className="block">Finished Properly</span>
            </h2>
          </div>

          {/* Body */}
          <p 
            ref={bodyRef}
            className="body-large text-brand-gray max-w-md mb-10"
            style={{ willChange: 'transform, opacity' }}
          >
            From framing and insulation to flooring and lighting—turn unused space into your favorite room.
          </p>

          {/* CTA */}
          <button 
            ref={ctaRef}
            onClick={scrollToContact}
            className="btn-primary"
            style={{ willChange: 'transform, opacity' }}
          >
            Finish Your Basement
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BasementsSection;
