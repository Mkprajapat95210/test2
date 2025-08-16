import React from 'react';
import FollowItem from './FollowItem';
import ProfileSidebar from './ProfileSidebar';

const ProfileFollowers: React.FC = () => {
  return (
    <div className="profile-wrapper">
      <div className="profile-content">
        <div className="follow-wrapper">
          <FollowItem btnText="Follow" />
          <FollowItem btnText="Follow" />
          <FollowItem btnText="Follow" />
          <FollowItem btnText="Follow" />
          <FollowItem btnText="Follow" />
          <FollowItem btnText="Follow" />
          <FollowItem btnText="Follow" />
        </div>
      </div>
      <ProfileSidebar />
    </div>
  );
};

export default ProfileFollowers;