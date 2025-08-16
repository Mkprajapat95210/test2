import React from 'react';

interface BadgeListProps {
  classNames?: string;
}

const BadgeList: React.FC<BadgeListProps> = ({ classNames = '' }) => {
  const badges = Array.from({ length: 8 }, (_, i) => i + 1);
  return (
    <ul className={`badge-list ${classNames}`}>
      {badges.map((num) => (
        <li className="badge-list__item" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Badge Info" key={num}>
          <img src={`/assets/images/thumbs/badge${num}.png`} alt="" />
        </li>
      ))}
    </ul>
  );
};

export default BadgeList;