import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBillboardTiltedCarousel from '@/components/sections/hero/HeroBillboardTiltedCarousel';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import PricingSplitCards from '@/components/sections/pricing/PricingSplitCards';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';
import { CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardTiltedCarousel
      tag="Expert Cleaning Services"
      title="Making Your Home Shine Again"
      description="Professional, reliable, and thorough home cleaning services that you can trust. Let Cynthia's Shine bring the sparkle back to your living space."
      primaryButton={{
        text: "Get a Quote",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Our Services",
        href: "#services",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-woman-cleaning-with-spray-using-squeegee-wash-mirror-bathroom-cute-blonde-girl-wearing-yellow-protective-glove-working-home-housework-housekeeping-concept_132075-13115.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-woman-playing-mop-as-guitar-standing-house-near-sofa_23-2148222240.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-cleaning-home_23-2150453345.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-cleaning-her-home_23-2148118470.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-cleaning-table_23-2148465010.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-housewife-cleaning-furniture-with-rag_1398-4312.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBorderGlow
      tag="Why Choose Us"
      title="Premium Cleaning Experience"
      description="We don't just clean; we care for your home with precision and attention to detail."
      features={[
        {
          icon: Sparkles,
          title: "Eco-Friendly Products",
          description: "Safe for your family and pets.",
        },
        {
          icon: CalendarCheck,
          title: "Easy Scheduling",
          description: "Book a clean in under 2 minutes.",
        },
        {
          icon: ShieldCheck,
          title: "Satisfaction Guaranteed",
          description: "If it's not clean, we redo it.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesRevealCardsBento
      tag="Our Services"
      title="Comprehensive Cleaning"
      description="Tailored solutions for every corner of your property."
      items={[
        {
          title: "Living Areas",
          description: "Dusting, vacuuming, and surface polishing.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/mother-kids-having-fun-sofa_23-2147664033.jpg",
        },
        {
          title: "Kitchen Deep Clean",
          description: "Appliance cleaning, sanitization, and grease removal.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/book-near-flowers-pumpkin_23-2147767760.jpg",
        },
        {
          title: "Bedroom Refresh",
          description: "Bed making, dusting, and floor cleaning.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-roommates-spending-time-indoors_23-2149485697.jpg",
        },
        {
          title: "Bathroom Sanitation",
          description: "Scrubbing, sanitization, and mirror polishing.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/white-tiles-wall_74190-5379.jpg",
        },
        {
          title: "Dining Room",
          description: "Polishing furniture and detailed floor cleaning.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/man-servant-cleaning-house_23-2149587643.jpg",
        },
        {
          title: "Home Office",
          description: "Organizing, dusting, and tech surface care.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-woman-holding-artwork_23-2148372150.jpg",
        },
        {
          title: "Entryway & Hallways",
          description: "Deep cleaning of high-traffic areas.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-delivery-woman-holding-bag_23-2148767172.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeCards
      tag="Happy Clients"
      title="What They Say"
      description="Join hundreds of happy families enjoying a cleaner, brighter home every day."
      testimonials={[
        {
          name: "Anna S.",
          role: "Busy Professional",
          quote: "Cynthia's Shine makes my weekends worry-free. Incredible service!",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-satisfied-customer-making-ok-gesture_74855-3646.jpg",
        },
        {
          name: "Mark D.",
          role: "Homeowner",
          quote: "The kitchen has never looked this good. Totally impressed.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-black-blazer-portrait_23-2152009548.jpg",
        },
        {
          name: "Julia M.",
          role: "Mom of 3",
          quote: "Safe, thorough, and super professional. Life savers!",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-leaning-table-while-man-washing-dishes_23-2148113951.jpg",
        },
        {
          name: "David W.",
          role: "Tech Founder",
          quote: "My office feels completely rejuvenated every week.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-hairdresser-apron-looking-front-showing-ok-sign-smiling-standing-green-wall_141793-64876.jpg",
        },
        {
          name: "Susan P.",
          role: "Designer",
          quote: "Attention to detail is unmatched in the city.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-talking-phone_23-2148461401.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingSplitCards
      tag="Flexible Rates"
      title="Choose Your Clean"
      description="Simple and transparent pricing plans for every home size."
      plans={[
        {
          tag: "Standard",
          price: "$120",
          period: "per clean",
          description: "Perfect for maintenance cleanings.",
          primaryButton: {
            text: "Choose Plan",
            href: "#contact",
          },
          featuresTitle: "Included Services",
          features: [
            "Kitchen",
            "Bathroom",
            "Living Room",
            "Vacuum & Mop",
          ],
        },
        {
          tag: "Deep Clean",
          price: "$250",
          period: "one-time",
          description: "Total rejuvenation for your property.",
          primaryButton: {
            text: "Choose Plan",
            href: "#contact",
          },
          featuresTitle: "Included Services",
          features: [
            "Everything in Standard",
            "Baseboards",
            "Inside Cabinets",
            "Window Sills",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsSimpleCards
      tag="Our Impact"
      title="By The Numbers"
      description="We are proud of the shine we've delivered across our community."
      metrics={[
        {
          value: "1500+",
          description: "Homes Cleaned",
        },
        {
          value: "98%",
          description: "Customer Satisfaction",
        },
        {
          value: "5",
          description: "Years of Experience",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Common Questions"
      title="Need Help?"
      description="Find answers to our most commonly asked questions below."
      items={[
        {
          question: "Are your cleaning products safe?",
          answer: "Yes, we use non-toxic, eco-friendly supplies.",
        },
        {
          question: "Do I need to be home?",
          answer: "Not at all, our team is trusted and vetted.",
        },
        {
          question: "What is your cancellation policy?",
          answer: "You can cancel up to 24 hours before your booking.",
        },
        {
          question: "Are you fully insured?",
          answer: "We are fully bonded and insured for your peace of mind.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Book Now"
      text="Ready for a sparkling clean home? Let's get started today."
      primaryButton={{
        text: "Book My Clean",
        href: "mailto:hello@cynthiasshine.com",
      }}
      secondaryButton={{
        text: "Call Us",
        href: "tel:555-0123",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
