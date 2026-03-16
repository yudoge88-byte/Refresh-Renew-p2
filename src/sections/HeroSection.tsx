import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const microRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Initial states
      gsap.set(bandRef.current, { x: '-60vw', opacity: 1 });
      gsap.set(headlineRef.current?.children || [], { y: 40, opacity: 0 });
      gsap.set(subheadRef.current, { y: 18, opacity: 0 });
      gsap.set(ctaRef.current, { y: 18, opacity: 0 });
      gsap.set(microRef.current, { opacity: 0 });
      gsap.set(imageRef.current, { scale: 1.1, opacity: 0 });

      // Animation sequence
      tl.to(imageRef.current, { scale: 1, opacity: 1, duration: 1.2 })
        .to(bandRef.current, { x: 0, duration: 0.9 }, 0.1)
        .to(microRef.current, { opacity: 1, duration: 0.5 }, 0.4)
        .to(headlineRef.current?.children || [], { 
          y: 0, 
          opacity: 1, 
          duration: 0.7, 
          stagger: 0.08 
        }, 0.5)
        .to(subheadRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.8)
        .to(ctaRef.current, { y: 0, opacity: 1, duration: 0.6 }, 0.95);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset to visible when scrolling back to top
            gsap.to(bandRef.current, { x: 0, opacity: 1, duration: 0.3 });
            gsap.to(headlineRef.current, { x: 0, opacity: 1, duration: 0.3 });
            gsap.to(ctaRef.current, { y: 0, opacity: 1, duration: 0.3 });
            gsap.to(imageRef.current, { scale: 1, duration: 0.3 });
          }
        }
      });

      // SETTLE phase (0-70%): hold position
      // EXIT phase (70-100%): elements exit
      scrollTl
        .fromTo(bandRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-55vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(headlineRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-18vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(ctaRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '12vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        )
        .fromTo(imageRef.current, 
          { scale: 1 }, 
          { scale: 1.06, ease: 'none' }, 
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="hero"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src="/images/hero-living-room.jpg" 
          alt="Modern renovated living room"
          className="w-full h-full object-cover image-cool-grade"
        />
      </div>

      {/* Left Black Band */}
      <div 
        ref={bandRef}
        className="absolute left-0 top-0 w-[62vw] h-full bg-brand-black diagonal-band-left"
        style={{ willChange: 'transform, opacity' }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="relative z-10 w-full px-6 lg:px-0 lg:pl-[7vw]">
          {/* Micro Label */}
          <span 
            ref={microRef}
            className="micro-label text-brand-lime mb-6 block"
          >
            Hamilton & Golden Horseshoe
          </span>

          {/* Headline */}
          <div ref={headlineRef} className="mb-8">
            <h1 className="heading-hero text-white font-heading font-black uppercase">
              <span className="block">Refresh Your</span>
              <span className="block">Space</span>
            </h1>
            <h1 className="heading-hero text-white font-heading font-black uppercase mt-2">
              <span className="block">Renew Your</span>
              <span className="block">Home</span>
            </h1>
          </div>

          {/* Subheadline */}
          <p 
            ref={subheadRef}
            className="body-large text-brand-gray max-w-md mb-10"
          >
            Full-service renovations, additions, and finishing—built on time, 
            on budget, and built to last.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <button 
              onClick={scrollToContact}
              className="btn-primary"
            >
              <Phone className="w-4 h-4 mr-2" />
              Get a Free Quote
            </button>
            <button 
              onClick={scrollToServices}
              className="btn-secondary"
            >
              View Our Work
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
