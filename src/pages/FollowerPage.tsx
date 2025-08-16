import React from 'react';
import Preloader from '../components/Preloader';
import Overlay from '../components/Overlay';
import SideOverlay from '../components/SideOverlay';
import ScrollToTop from '../components/ScrollToTop';
import MobileMenu from '../components/MobileMenu';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNav from '../components/DashboardNav';
import FollowItem from '../components/FollowItem';
import DashboardFooter from '../components/DashboardFooter';

const FollowerPage: React.FC = () => {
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
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
                    <FollowItem
                      authorName="Oviousdev"
                      itemsCount={77}
                      followersCount={100}
                      memberSince="September 2018"
                      sales={15830}
                      ratingsCount={116}
                    />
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

export default FollowerPage;