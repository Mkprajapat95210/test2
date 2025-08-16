import React from 'react';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import BreadcrumbFour from '../components/BreadcrumbFour';
import CartPersonalInfo from '../components/CartPersonalInfo';
import BrandSection from '../components/BrandSection';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

const CartPersonalPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbFour />
      <CartPersonalInfo />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default CartPersonalPage;