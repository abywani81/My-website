import { useState, useEffect } from 'react';
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { Projects } from './Projects';
import { Journey } from './Journey';
import { Testimonials } from './Testimonials';
import { DesignProcess } from './DesignProcess';
import { WorkTogether } from './WorkTogether';
import { Footer } from './Footer';
import { CaseStudyRoyalEnfield } from './case-studies/CaseStudyRoyalEnfield';
import { CaseStudyNOQOD } from './case-studies/CaseStudyNOQOD';
import { CaseStudyEcommerce } from './case-studies/CaseStudyEcommerce';
import { CaseStudyFintech } from './case-studies/CaseStudyFintech';

export function Router() {
  const [currentPage, setCurrentPage] = useState('home');
  const [caseStudyId, setCaseStudyId] = useState<string | null>(null);

  useEffect(() => {
    const handleRouteChange = (event: CustomEvent) => {
      const { page, id } = event.detail;
      setCurrentPage(page);
      setCaseStudyId(id);
      window.scrollTo(0, 0);
    };

    window.addEventListener('navigate' as any, handleRouteChange);
    return () => window.removeEventListener('navigate' as any, handleRouteChange);
  }, []);

  const renderPage = () => {
    if (currentPage === 'case-study' && caseStudyId) {
      switch (caseStudyId) {
        case '1':
          return <CaseStudyRoyalEnfield />;
        case '2':
          return <CaseStudyNOQOD />;
        case '3':
          return <CaseStudyEcommerce />;
        case '4':
          return <CaseStudyFintech />;
        default:
          return <HomePage />;
      }
    }
    return <HomePage />;
  };

  return renderPage();
}

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Projects />
      <Journey />
      <Testimonials />
      <DesignProcess />
      <WorkTogether />
      <Footer />
    </div>
  );
}

// Navigation helper function
export function navigateTo(page: string, id?: string) {
  const event = new CustomEvent('navigate', {
    detail: { page, id }
  });
  window.dispatchEvent(event);
}