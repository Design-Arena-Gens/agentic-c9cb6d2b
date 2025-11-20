'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [formData, setFormData] = useState({
    name: 'Faraz Murtaza',
    email: '',
    phone: '',
    from: '',
    to: '',
    date: '',
    passengers: 1,
    ticketType: 'standard'
  });

  const [submitted, setSubmitted] = useState(false);

  const ukCities = [
    'London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow',
    'Liverpool', 'Edinburgh', 'Bristol', 'Sheffield', 'Newcastle',
    'Cardiff', 'Belfast', 'Oxford', 'Cambridge', 'Brighton'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculatePrice = () => {
    const basePrice = 50;
    const multiplier = formData.ticketType === 'first-class' ? 2.5 : formData.ticketType === 'premium' ? 1.5 : 1;
    return (basePrice * multiplier * formData.passengers).toFixed(2);
  };

  if (submitted) {
    return (
      <div className={styles.container}>
        <div className={styles.ticket}>
          <div className={styles.ticketHeader}>
            <h1>🎫 UK Rail Ticket</h1>
            <div className={styles.ticketNumber}>Booking: UK-{Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
          </div>

          <div className={styles.ticketBody}>
            <div className={styles.ticketRow}>
              <span className={styles.label}>Passenger:</span>
              <span className={styles.value}>{formData.name}</span>
            </div>

            <div className={styles.ticketRow}>
              <span className={styles.label}>From:</span>
              <span className={styles.value}>{formData.from}</span>
            </div>

            <div className={styles.ticketRow}>
              <span className={styles.label}>To:</span>
              <span className={styles.value}>{formData.to}</span>
            </div>

            <div className={styles.ticketRow}>
              <span className={styles.label}>Date:</span>
              <span className={styles.value}>{new Date(formData.date).toLocaleDateString('en-GB', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>

            <div className={styles.ticketRow}>
              <span className={styles.label}>Passengers:</span>
              <span className={styles.value}>{formData.passengers}</span>
            </div>

            <div className={styles.ticketRow}>
              <span className={styles.label}>Class:</span>
              <span className={styles.value}>{formData.ticketType.charAt(0).toUpperCase() + formData.ticketType.slice(1)}</span>
            </div>

            <div className={styles.ticketRow}>
              <span className={styles.label}>Contact:</span>
              <span className={styles.value}>{formData.email}</span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.label}>Total Price:</span>
              <span className={styles.price}>£{calculatePrice()}</span>
            </div>
          </div>

          <div className={styles.ticketFooter}>
            <p>Please arrive 15 minutes before departure</p>
            <p>Valid for travel on date shown only</p>
          </div>

          <button
            className={styles.backButton}
            onClick={() => setSubmitted(false)}
          >
            Book Another Ticket
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.formCard}>
        <h1 className={styles.title}>🚂 UK Train Ticket Booking</h1>
        <p className={styles.subtitle}>Book your journey across the United Kingdom</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Passenger Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={styles.input}
              placeholder="your.email@example.com"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className={styles.input}
              placeholder="+44 7XXX XXXXXX"
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="from">From</label>
              <select
                id="from"
                name="from"
                value={formData.from}
                onChange={handleChange}
                required
                className={styles.select}
              >
                <option value="">Select city</option>
                {ukCities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="to">To</label>
              <select
                id="to"
                name="to"
                value={formData.to}
                onChange={handleChange}
                required
                className={styles.select}
              >
                <option value="">Select city</option>
                {ukCities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="date">Travel Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className={styles.input}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="passengers">Passengers</label>
              <input
                type="number"
                id="passengers"
                name="passengers"
                value={formData.passengers}
                onChange={handleChange}
                required
                className={styles.input}
                min="1"
                max="10"
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="ticketType">Ticket Class</label>
            <select
              id="ticketType"
              name="ticketType"
              value={formData.ticketType}
              onChange={handleChange}
              required
              className={styles.select}
            >
              <option value="standard">Standard (£50 base)</option>
              <option value="premium">Premium (£75 base)</option>
              <option value="first-class">First Class (£125 base)</option>
            </select>
          </div>

          <div className={styles.priceDisplay}>
            <span>Total Price:</span>
            <span className={styles.priceAmount}>£{calculatePrice()}</span>
          </div>

          <button type="submit" className={styles.submitButton}>
            Book Ticket
          </button>
        </form>
      </div>
    </div>
  );
}
