import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SidebarOverlay from '../components/SidebarOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import Header from '../components/Header';
import BreadcrumbFour from '../components/BreadcrumbFour';
import CartTable from '../components/CartTable';
import BrandSlider from '../components/BrandSlider';
import Footer from '../components/Footer';
import BottomFooter from '../components/BottomFooter';

const CartPage = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SidebarOverlay />
      <ScrollToTop />
      <MobileMenu />
      <Header />
      <BreadcrumbFour />
      <CartTable />
      <BrandSlider />
      <Footer />
      <BottomFooter />
    </>
  );
};

export default CartPage;