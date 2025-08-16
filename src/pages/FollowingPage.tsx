import React from 'react';
import Preloader from './Preloader';
import Overlay from './Overlay';
import SideOverlay from './SideOverlay';
import ScrollToTop from './ScrollToTop';
import MobileMenu from './MobileMenu';
import DashboardSidebar from './DashboardSidebar';
import DashboardNav from './DashboardNav';
import FollowItem from './FollowItem';
import DashboardFooter from './DashboardFooter';

const FollowingPage: React.FC = () => {
  return (
    <>
      <Preloader />
      <Overlay />
      <SideOverlay />
      <ScrollToTop />
      <MobileMenu />

      <section className="dashboard">
        <div className="dashboard__inner d-flex">
          <DashboardSidebar />
          <div className="dashboard-body">
            <DashboardNav />
            <div className="dashboard-body__content">
              <div className="card common-card">
                <div className="card-body">
                  <div className="follow-wrapper">
                    <FollowItem />
                    <FollowItem />
                    <FollowItem />
                    <FollowItem />
                    <FollowItem />
                    <FollowItem />
                    <FollowItem />
                    <FollowItem />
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

export default FollowingPage;