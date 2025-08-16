import React from 'react';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SideOverlay from '../components/SideOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import ThankYouSection from '../components/ThankYouSection';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

const CartThankYouPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SideOverlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <ThankYouSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default CartThankYouPage;
