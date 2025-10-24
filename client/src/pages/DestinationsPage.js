import React from 'react';
import BookingCard from '../components/BookingCard';
import './DestinationsPage.css';

const destinations = [
  {
    id: 1,
    name: 'Mars Colony',
    description: 'Experience the red planet.',
    image: 'https://placehold.co/300x200',
  },
  {
    id: 2,
    name: 'Lunar Outpost',
    description: 'Visit the moon.',
    image: 'https://placehold.co/300x200',
  },
];

const DestinationsPage = () => {
  return (
    <div className="destinations-page">
      <h2>Destinations</h2>
      <div className="destinations-list">
        {destinations.map((dest) => (
          <BookingCard key={dest.id} destination={dest} />
        ))}
      </div>
    </div>
  );
};

export default DestinationsPage;