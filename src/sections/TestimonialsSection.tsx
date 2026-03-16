import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TestimonialsSectionProps {
  className?: string;
}

const TestimonialsSection = ({ className = '' }: TestimonialsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Cards animation
      const cards = cardsRef.current?.children || [];
      gsap.fromTo(cards,
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const testimonials = [
    {
      image: '/images/testimonial-01.jpg',
      name: 'Sarah M.',
      location: 'Ancaster',
      project: 'Kitchen Renovation',
      quote: 'They kept the site clean, stayed on schedule, and the finish quality is outstanding. Our kitchen is now the heart of our home.',
      rating: 5,
    },
    {
      image: '/images/testimonial-02.jpg',
      name: 'James T.',
      location: 'Westdale',
      project: 'Basement Finishing',
      quote: 'Clear quotes, no surprises, and a team that actually listens. They transformed our damp basement into a beautiful family room.',
      rating: 5,
    },
    {
      image: '/images/testimonial-03.jpg',
      name: 'Priya K.',
      location: 'Stoney Creek',
      project: 'Bathroom Renovation',
      quote: 'Our bathroom finally works for our family. Worth every penny. The attention to detail was incredible.',
      rating: 5,
    },
  ];

  return (
    <section 
      ref={sectionRef}
      id="testimonials"
      className={`relative bg-brand-white py-24 ${className}`}
    >
      <div className="w-full px-6 lg:px-12 max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="heading-section text-brand-black font-heading font-black uppercase mb-4">
            What Homeowners Say
          </h2>
          <p className="body-large text-gray-600">
            Real projects. Real results. Real people.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div ref={cardsRef} className="space-y-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-brand-black text-white overflow-hidden shadow-card"
            >
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="md:w-2/5 h-64 md:h-auto">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-brand-lime text-brand-lime" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg md:text-xl font-body text-white/90 mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Author */}
                  <div>
                    <p className="font-heading font-bold text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-brand-gray text-sm">
                      {testimonial.project} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
