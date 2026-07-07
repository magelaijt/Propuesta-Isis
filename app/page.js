import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import Manifesto from '@/components/Manifesto';
import Treatments from '@/components/Treatments';
import Terroir from '@/components/Terroir';
import Products from '@/components/Products';
import Ambassadors from '@/components/Ambassadors';
import Contact from '@/components/Contact';
import SiteFooter from '@/components/SiteFooter';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Manifesto />
        <Treatments />
        <Terroir />
        <Products />
        <Ambassadors />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
