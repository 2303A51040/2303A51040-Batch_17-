import React from 'react';
import './BookingCard.css';

const BookingCard = ({ destination }) => {
  return (
    <div className="booking-card">
      <img src={destination.image} alt={destination.name} />
      <h3>{destination.name}</h3>
      <p>{destination.description}</p>
      <button>Book Now</button>
    </div>
  );
};

export default BookingCard;