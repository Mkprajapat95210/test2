import React from 'react';
import CommentItem from './CommentItem';

const CommentList: React.FC = () => {
  return (
    <div className="comment mt-64 mb-64">
      <h5 className="mb-32">2 Comments</h5>
      <ul className="comment-list">
        <CommentItem
          name="Jenny Wilson"
          date="Jan 21, 2024 at 11:25 pm"
          text="Lorem ipsum dolor sit amet consectetur. Nec nunc pellentesque massa pretium. Quam sapien nec venenatis vivamus sed cras faucibus mi viverra. Quam faucibus morbi cras vitae neque. Necnunc pellentesque massa pretium."
          avatarSrc="/assets/images/thumbs/comment1.png"
        >
          <ul className="comment-list comment-list--two">
            <CommentItem
              name="Courtney Henry"
              date="Jan 21, 2024 at 11:25 pm"
              text="Lorem ipsum dolor sit amet consectetur. Nec nunc pellentesque massa pretium. Quam sapien nec venenatis vivamus sed cras faucibus."
              avatarSrc="/assets/images/thumbs/comment2.png"
            />
          </ul>
        </CommentItem>
      </ul>
    </div>
  );
};
export default CommentList;