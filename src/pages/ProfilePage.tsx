import React from 'react';
import Preloader from './components/Preloader';
import Overlay from './components/Overlay';
import SidebarOverlay from './components/SidebarOverlay';
import ScrollToTop from './components/ScrollToTop';
import MobileMenu from './components/MobileMenu';
import Header from './components/Header';
import BreadcrumbThree from './components/BreadcrumbThree';
import ProfileSection from './components/ProfileSection';
import BrandSection from './components/BrandSection';
import Footer from './components/Footer';
import BottomFooter from './components/BottomFooter';

const ProfilePage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbThree />
      <ProfileSection />
      <BrandSection />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default ProfilePage;