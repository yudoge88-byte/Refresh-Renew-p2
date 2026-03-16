import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageSquare, FileText, Hammer, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  className?: string;
}

const ProcessSection = ({ className = '' }: ProcessSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLUListElement>(null);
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
          { x: '-60vw', opacity: 1 }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(headlineRef.current, 
          { x: '-18vw', opacity: 0 }, 
          { x: 0, opacity: 1, ease: 'none' }, 
          0.06
        )
        .fromTo(stepsRef.current?.children || [], 
          { x: '-10vw', opacity: 0 }, 
          { x: 0, opacity: 1, stagger: 0.02, ease: 'none' }, 
          0.1
        )
        .fromTo(ctaRef.current, 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.2
        )
        .fromTo(imageRef.current, 
          { scale: 1.08, x: '-3vw' }, 
          { scale: 1, x: 0, ease: 'none' }, 
          0
        );

      // EXIT (70-100%)
      scrollTl
        .to(bandRef.current, { 
          x: '-55vw', 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.7)
        .to(headlineRef.current, { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.7)
        .to(stepsRef.current?.children || [], { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.75)
        .to(ctaRef.current, { 
          opacity: 0, 
          ease: 'power2.in' 
        }, 0.75)
        .to(imageRef.current, { 
          scale: 1.05, 
          x: '3vw', 
          ease: 'none' 
        }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  const steps = [
    { icon: MessageSquare, label: 'Consultation & scope' },
    { icon: FileText, label: 'Detailed quote & timeline' },
    { icon: Hammer, label: 'Build with weekly updates' },
    { icon: CheckCircle, label: 'Final walkthrough & warranty' },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="process"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img 
          src="/images/process-carpentry.jpg" 
          alt="Carpentry work in progress"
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
          {/* Headline */}
          <div ref={headlineRef} className="mb-10" style={{ willChange: 'transform, opacity' }}>
            <h2 className="heading-section text-white font-heading font-black uppercase">
              <span className="block">Our Process</span>
            </h2>
            <h2 className="heading-section text-brand-lime font-heading font-black uppercase mt-2">
              <span className="block">Start to Finish</span>
            </h2>
          </div>

          {/* Steps */}
          <ul ref={stepsRef} className="space-y-5 mb-10">
            {steps.map((step, index) => (
              <li 
                key={index} 
                className="flex items-center gap-4 text-white body-large"
                style={{ willChange: 'transform, opacity' }}
              >
                <div className="w-10 h-10 rounded-full bg-brand-lime/20 flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-5 h-5 text-brand-lime" />
                </div>
                <span>{step.label}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button 
            ref={ctaRef}
            onClick={scrollToContact}
            className="btn-primary"
            style={{ willChange: 'transform, opacity' }}
          >
            Book a Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
