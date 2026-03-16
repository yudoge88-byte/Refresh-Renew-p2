import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    neighborhood: '',
    projectType: '',
    budget: '',
    startDate: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo(formRef.current,
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      neighborhood: '',
      projectType: '',
      budget: '',
      startDate: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className={`relative bg-brand-black py-24 ${className}`}
    >
      <div className="w-full px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div ref={leftRef}>
            <h2 className="heading-section text-white font-heading font-black uppercase mb-6">
              Ready to<br />Renovate?
            </h2>
            
            <p className="body-large text-brand-gray mb-10">
              Tell us what you're planning. We'll reply within one business day with next steps.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <a 
                href="tel:9055550142"
                className="flex items-center gap-4 text-white hover:text-brand-lime transition-colors group"
              >
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center group-hover:bg-brand-lime/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-brand-gray">Call Us</p>
                  <p className="text-lg font-semibold">(905) 555-0142</p>
                </div>
              </a>

              <a 
                href="mailto:hello@refreshrenew.ca"
                className="flex items-center gap-4 text-white hover:text-brand-lime transition-colors group"
              >
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center group-hover:bg-brand-lime/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-brand-gray">Email Us</p>
                  <p className="text-lg font-semibold">hello@refreshrenew.ca</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-brand-gray">Service Area</p>
                  <p className="text-lg font-semibold">Hamilton & Golden Horseshoe</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-brand-gray">Business Hours</p>
                  <p className="text-lg font-semibold">Mon–Fri: 7am–6pm | Sat: 8am–4pm</p>
                </div>
              </div>
            </div>

            {/* Service Areas List */}
            <div>
              <p className="micro-label text-brand-lime mb-4">Areas We Serve</p>
              <div className="flex flex-wrap gap-2">
                {['Hamilton', 'Ancaster', 'Dundas', 'Stoney Creek', 'Flamborough', 'Binbrook', 'Waterdown'].map((area) => (
                  <span 
                    key={area}
                    className="px-3 py-1 bg-white/10 text-white text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div 
            ref={formRef}
            className="bg-brand-white p-8 md:p-10 shadow-card"
          >
            <h3 className="font-heading font-bold text-xl text-brand-black uppercase mb-6">
              Request a Free Quote
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name & Phone Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="(905) 555-0142"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-brand-black mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="your@email.com"
                />
              </div>

              {/* Neighborhood */}
              <div>
                <label className="block text-sm font-medium text-brand-black mb-2">
                  Hamilton Neighbourhood or Area
                </label>
                <input
                  type="text"
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Ancaster, Westdale, Stoney Creek"
                />
              </div>

              {/* Project Type & Budget Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-2">
                    Type of Project
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select project type</option>
                    <option value="kitchen">Kitchen Renovation</option>
                    <option value="bathroom">Bathroom Renovation</option>
                    <option value="basement">Basement Finishing</option>
                    <option value="addition">Home Addition</option>
                    <option value="deck">Deck / Outdoor Space</option>
                    <option value="fullhome">Full Home Renovation</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-2">
                    Approximate Budget
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select budget range</option>
                    <option value="under10k">Under $10,000</option>
                    <option value="10k-25k">$10,000 – $25,000</option>
                    <option value="25k-50k">$25,000 – $50,000</option>
                    <option value="50k-100k">$50,000 – $100,000</option>
                    <option value="over100k">$100,000+</option>
                  </select>
                </div>
              </div>

              {/* Preferred Start Date */}
              <div>
                <label className="block text-sm font-medium text-brand-black mb-2">
                  Preferred Start Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-brand-black mb-2">
                  Tell us about your project
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="form-input resize-none"
                  placeholder="Describe your project, timeline, and any specific requirements..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full btn-primary justify-center py-4"
              >
                <Send className="w-4 h-4 mr-2" />
                Send My Request
              </button>

              <p className="text-xs text-gray-500 text-center">
                Your consultation and quote are completely free with no obligation.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="bg-brand-white border-0">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-brand-black font-heading font-bold text-xl">
              <CheckCircle className="w-6 h-6 text-brand-lime" />
              Request Submitted!
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Thank you for reaching out. We'll review your project details and get back to you within one business day with next steps.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ContactSection;
