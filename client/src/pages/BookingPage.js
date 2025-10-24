import React from 'react';
import './BookingPage.css';

const BookingPage = () => {
  return (
    <div className="booking-page">
      <h2>Booking</h2>
      <form>
        <label>
          Name:
          <input type="text" name="name" />
        </label>
        <label>
          Email:
          <input type="email" name="email" />
        </label>
        <label>
          Destination:
          <select>
            <option>Mars Colony</option>
            <option>Lunar Outpost</option>
          </select>
        </label>
        <button type="submit">Book</button>
      </form>
    </div>
  );
};

export default BookingPage;