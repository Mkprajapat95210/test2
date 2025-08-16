import React from 'react';
import Preloader from './Preloader';
import Overlay from './Overlay';
import ScrollToTop from './ScrollToTop';
import MobileMenu from './MobileMenu';
import Header from './Header';
import BreadcrumbTwo from './BreadcrumbTwo';
import ContactSection from './ContactSection';
import NewsletterTwo from './NewsletterTwo';
import BrandSection from './BrandSection';
import Footer from './Footer';

const ContactPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <main>
        <BreadcrumbTwo />
        <ContactSection />
        <NewsletterTwo />
        <BrandSection />
      </main>
      <Footer />
    </>
  );
};

export default ContactPage;