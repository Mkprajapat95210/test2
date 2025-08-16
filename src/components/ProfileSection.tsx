import React from 'react';
import ProfileContent from './ProfileContent';
import ProfilePortfolio from './ProfilePortfolio';
import ProfileFollowers from './ProfileFollowers';
import ProfileFollowing from './ProfileFollowing';
import ProfileSettings from './ProfileSettings';
import ProfileHiddenItem from './ProfileHiddenItem';
import ProfileRefunded from './ProfileRefunded';
import ProfileEarning from './ProfileEarning';
import ProfileStatement from './ProfileStatement';
import ProfileReview from './ProfileReview';
import ProfileDownload from './ProfileDownload';

const ProfileSection: React.FC = () => {
  return (
    <section className="profile pt-5 padding-b-120">
      <div className="container container-two">
        <div className="tab-content" id="pills-tabb">
          <div className="tab-pane fade show active" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab" tabIndex={0}>
            <ProfileContent />
          </div>
          <div className="tab-pane fade" id="pills-portfolio" role="tabpanel" aria-labelledby="pills-portfolio-tab" tabIndex={0}>
            <ProfilePortfolio />
          </div>
          <div className="tab-pane fade" id="pills-followerss" role="tabpanel" aria-labelledby="pills-followerss-tab" tabIndex={0}>
            <ProfileFollowers />
          </div>
          <div className="tab-pane fade" id="pills-Followingg" role="tabpanel" aria-labelledby="pills-Followingg-tab" tabIndex={0}>
            <ProfileFollowing />
          </div>
          <div className="tab-pane fade" id="pills-Settingss" role="tabpanel" aria-labelledby="pills-Settingss-tab" tabIndex={0}>
            <ProfileSettings />
          </div>
          <div className="tab-pane fade" id="pills-hiddenItem" role="tabpanel" aria-labelledby="pills-hiddenItem-tab" tabIndex={0}>
            <ProfileHiddenItem />
          </div>
          <div className="tab-pane fade" id="pills-refunded" role="tabpanel" aria-labelledby="pills-refunded-tab" tabIndex={0}>
            <ProfileRefunded />
          </div>
          <div className="tab-pane fade" id="pills-earning" role="tabpanel" aria-labelledby="pills-earning-tab" tabIndex={0}>
            <ProfileEarning />
          </div>
          <div className="tab-pane fade" id="pills-statement" role="tabpanel" aria-labelledby="pills-statement-tab" tabIndex={0}>
            <ProfileStatement />
          </div>
          <div className="tab-pane fade" id="pills-review" role="tabpanel" aria-labelledby="pills-review-tab" tabIndex={0}>
            <ProfileReview />
          </div>
          <div className="tab-pane fade" id="pills-download" role="tabpanel" aria-labelledby="pills-download-tab" tabIndex={0}>
            <ProfileDownload />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;