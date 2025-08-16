import React from 'react';
import Preloader from './components/Preloader';
import Overlay from './components/Overlay';
import ScrollToTop from './components/ScrollToTop';
import MobileMenu from './components/MobileMenu';
import SaleOffer from './components/SaleOffer';
import Header from './components/Header';
import BannerTwo from './components/BannerTwo';
import PopularItemsSection from './components/PopularItemsSection';
import SellingProductsSection from './components/SellingProductsSection';
import NewArrivalProductsSection from './components/NewArrivalProductsSection';
import FeaturedContributorSection from './components/FeaturedContributorSection';
import ServiceSection from './components/ServiceSection';
import TestimonialSection from './components/TestimonialSection';
import PricingSection from './components/PricingSection';
import BrandSection from './components/BrandSection';
import SellerSection from './components/SellerSection';
import ArticleSection from './components/ArticleSection';
import ResourceSection from './components/ResourceSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

const HomePage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />
      <SaleOffer />
      <Header />
      <main className="main-content">
        <BannerTwo />
        <PopularItemsSection />
        <SellingProductsSection />
        <NewArrivalProductsSection />
        <FeaturedContributorSection />
        <ServiceSection />
        <TestimonialSection />
        <PricingSection />
        <BrandSection />
        <SellerSection />
        <ArticleSection />
        <ResourceSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
