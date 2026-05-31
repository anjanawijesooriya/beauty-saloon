import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/home/hero-section';
import { CategoriesSection } from '@/components/home/categories-section';
import { FeaturedServices } from '@/components/home/featured-services';
import { FeaturedStylists } from '@/components/home/featured-stylists';
import { HowItWorks } from '@/components/home/how-it-works';
import { TestimonialsSection } from '@/components/home/testimonials';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CategoriesSection />
        <HowItWorks />
        <FeaturedServices />
        <FeaturedStylists />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
