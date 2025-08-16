import React from 'react';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import CoverPhoto from '../components/CoverPhoto';
import ProfileInfo from '../components/ProfileInfo';
import ProfileTabs from '../components/ProfileTabs';
import DashboardFooter from '../components/DashboardFooter';

const DashboardProfilePage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <ScrollToTop />
      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />

          <div className="dashboard-body">
            <DashboardNav />

            <CoverPhoto />

            <div className="dashboard-body__content profile-content-wrapper z-index-1 position-relative mt--100">
              <div className="profile">
                <div className="row gy-4">
                  <div className="col-xxl-3 col-xl-4">
                    <ProfileInfo />
                  </div>
                  <div className="col-xxl-9 col-xl-8">
                    <ProfileTabs />
                  </div>
                </div>
              </div>
            </div>

            <DashboardFooter />
          </div>
        </div>
      </section>
    </>
  );
};

export default DashboardProfilePage;
