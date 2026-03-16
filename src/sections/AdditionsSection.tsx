import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface AdditionsSectionProps {
  className?: string;
}

const AdditionsSection = ({ className = '' }: AdditionsSectionProps) => {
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
          { x: '60vw', opacity: 1 }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(headlineRef.current, 
          { x: '18vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.06
        )
        .fromTo(bodyRef.current, 
          { y: '8vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.12
        )
        .fromTo(ctaRef.current, 
          { y: '8vh', opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.15
        )
        .fromTo(imageRef.current, 
          { scale: 1.08 }, 
          { scale: 1, ease: 'none' }, 
          0
        );

      // EXIT (70-100%)
      scrollTl
        .to(bandRef.current, { 
          x: '55vw', 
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
          scale: 1.05, 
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
      id="additions"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img 
          src="/images/exterior-addition.jpg" 
          alt="Home exterior with addition"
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
          <div ref={headlineRef} className="mb-8" style={{ willChange: 'transform, opacity' }}>
            <h2 className="heading-section text-white font-heading font-black uppercase">
              <span className="block">Additions</span>
            </h2>
            <h2 className="heading-section text-brand-lime font-heading font-black uppercase mt-2">
              <span className="block">& Exteriors</span>
            </h2>
          </div>

          {/* Body */}
          <p 
            ref={bodyRef}
            className="body-large text-brand-gray max-w-md mb-10 ml-auto"
            style={{ willChange: 'transform, opacity' }}
          >
            Expand your footprint with seamless design, solid structure, and finishes that match your home.
          </p>

          {/* CTA */}
          <button 
            ref={ctaRef}
            onClick={scrollToContact}
            className="btn-primary inline-flex"
            style={{ willChange: 'transform, opacity' }}
          >
            Explore Additions
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AdditionsSection;
