import React from 'react';

interface TestimonialThreeItemProps {
  description: string;
  name: string;
  location: string;
  rating: number;
}

const TestimonialThreeItem: React.FC<TestimonialThreeItemProps> = ({ description, name, location, rating }) => {
  return (
    <div className="testimonial-three-item">
      <img src="/assets/images/icons/testi-quote.svg" alt="" className="testimonial-three-item__quote" />
      <p className="testimonial-three-item__desc fw-500 mb-24 text-heading mt-3">{description}</p>
      <h6 className="testimonial-three-item__name mb-2">{name}</h6>
      <span className="testimonial-three-item__text mb-2 font-18">{location}</span>
      <ul className="star-rating">
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i} className="star-rating__item font-20"><i className="las la-star"></i></li>
        ))}
      </ul>
    </div>
  );
};

export default TestimonialThreeItem;