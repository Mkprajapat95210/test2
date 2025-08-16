import React from 'react';

interface ResponseListItemProps {
  title: string;
  description: string;
}

const ResponseListItem: React.FC<ResponseListItemProps> = ({ title, description }) => {
  return (
    <li className="response-list__item">
      <h6 className="response-list__title fw-600 mb-2">{title}</h6>
      <p className="response-list__desc font-14">{description}</p>
    </li>
  );
};

export default ResponseListItem;