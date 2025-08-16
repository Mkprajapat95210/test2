import React from 'react';
import FollowItem from './FollowItem';
import ProfileSidebar from './ProfileSidebar';

const ProfileFollowing: React.FC = () => {
  return (
    <div className="profile-wrapper">
      <div className="profile-content">
        <div className="follow-wrapper">
          <FollowItem btnText="Unfollow" />
          <FollowItem btnText="Unfollow" />
          <FollowItem btnText="Unfollow" />
          <FollowItem btnText="Unfollow" />
          <FollowItem btnText="Unfollow" />
          <FollowItem btnText="Unfollow" />
          <FollowItem btnText="Unfollow" />
        </div>
      </div>
      <ProfileSidebar />
    </div>
  );
};

export default ProfileFollowing;