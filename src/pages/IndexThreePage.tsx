import React from 'react';
import Preloader from '../components/common/Preloader';
import Overlay from '../components/common/Overlay';
import SidebarOverlay from '../components/common/SidebarOverlay';
import ScrollToTop from '../components/common/ScrollToTop';
import MobileMenu from '../components/layout/MobileMenu';
import Header from '../components/layout/Header';
import BannerThree from '../components/home-three/BannerThree';
import BrandThree from '../components/home-three/BrandThree';
import AboutThree from '../components/home-three/AboutThree';
import ServiceThree from '../components/home-three/ServiceThree';
import FeaturedProducts from '../components/home-three/FeaturedProducts';
import WhyChooseUs from '../components/home-three/WhyChooseUs';
import WorkingProcess from '../components/home-three/WorkingProcess';
import LatestProject from '../components/latest-project/LatestProject';
import Team from '../components/team/Team';
import PaymentMethodSection from '../components/payment/PaymentMethodSection';
import TestimonialThree from '../components/testimonials/TestimonialThree';
import PricingPlanThree from '../components/pricing/PricingPlanThree';
import BlogSection from '../components/blog/BlogSection';
import NewsletterThree from '../components/newsletter/NewsletterThree';
import Footer from '../components/layout/Footer';
import BottomFooter from '../components/layout/BottomFooter';

const HomePage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu />

      <main className="main-wrapper index-three-wrapper position-relative z-index-1">
        <img src="/assets/images/shapes/border-box.png" alt="" className="border-box" />

        <Header />
        <BannerThree />
        <BrandThree />
        <AboutThree />
        <ServiceThree />
        <FeaturedProducts />
        <WhyChooseUs />
        <WorkingProcess />
        <LatestProject />
        <Team />
        <PaymentMethodSection />
        <TestimonialThree />
        <PricingPlanThree />
        <BlogSection />
        <NewsletterThree />
      </main>

      <Footer />
      <BottomFooter />
    </>
  );
};

export default HomePage;