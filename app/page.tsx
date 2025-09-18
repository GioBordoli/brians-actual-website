import { loadSiteContent } from '@/lib/content';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Steps from '@/components/Steps';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import CalendlyBlock from '@/components/CalendlyBlock';
import PodcastSocials from '@/components/PodcastSocials';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function HomePage() {
  const content = loadSiteContent();
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL || content.calendly.url || '';
  return (
    <main id="main" className="text-center">
      <Nav brand={content.brand} />
      <Hero brand={content.brand} hero={content.hero} calendlyUrl={url} />
      <section id="how" className="container py-16 md:py-24 text-center">
        <Steps items={content.howItWorks} />
      </section>
      <section id="about" className="container py-16 md:py-24 text-center">
        <About about={content.about} />
      </section>
      {Array.isArray(content.testimonials) && content.testimonials.length > 0 && (
        <section id="testimonials" className="container py-16 md:py-24 text-center">
          <Testimonials items={content.testimonials} />
        </section>
      )}
      <section id="calendly" className="container py-16 md:py-24 text-center">
        <CalendlyBlock title={content.calendly.title} text={content.calendly.text} url={url} />
      </section>
      <section id="podcast" className="container py-16 md:py-24 text-center">
        <PodcastSocials podcast={content.podcast} socials={content.socials} />
      </section>
      <section id="contact" className="container py-16 md:py-24 text-center">
        <ContactForm contact={content.contact} />
      </section>
      <Footer brand={content.brand} legal={content.legal} />
    </main>
  );
} 