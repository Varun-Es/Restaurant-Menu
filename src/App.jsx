import React from 'react';
import MenuItem from './MenuItem';
import './styles.css';

export default function App() {
  const mainCourses = [
    { name: "Butter Chicken", category: "Main Course", price: 250, description: "Creamy rich gravy", isVegetarian: false },
    { name: "Paneer Tikka Masala", category: "Main Course", price: 220, description: "Spicy paneer gravy", isVegetarian: true },
    { name: "Veg Biryani", category: "Main Course", price: 180, description: "Aromatic basmati rice", isVegetarian: true },
    { name: "Chicken Biryani", category: "Main Course", price: 200, description: "Hyderabadi dum biryani", isVegetarian: false }
  ];

  const desserts = [
    { name: "Gulab Jamun", category: "Dessert", price: 80, description: "Sweet and soft", isVegetarian: true },
    { name: "Ice Cream", category: "Dessert", price: 90, description: "Vanilla scoop", isVegetarian: true },
    { name: "Chocolate Brownie", category: "Dessert", price: 120, description: "Warm brownie", isVegetarian: true }
  ];

  const totalItems = mainCourses.length + desserts.length;

  const handleOrderNow = () => {
    alert("Thank you for your order! Our team will contact you shortly.");
  };

  const handleContactUs = () => {
    alert("Contact us at +91 9876543210 or visit www.delightfoods.com");
  };

  return (
    <div className="container">
      <header>
        <h1>Delight Restaurant</h1>
        <p>Delicious Food, Made Fresh Daily</p>
      </header>

      <section>
        <h2>Main Courses</h2>
        {mainCourses.map((item, index) => (
          <MenuItem key={index} {...item} />
        ))}
      </section>

      <section>
        <h2>Desserts</h2>
        {desserts.map((item, index) => (
          <MenuItem key={index} {...item} />
        ))}
      </section>

      <section className="info">
        <p><strong>Total Menu Items:</strong> {totalItems}</p>
        <p>Open Daily: 11 AM - 10 PM</p>
        <p>Contact: +91 9876543210</p>
        <div className="button-group">
          <button className="btn-order" onClick={handleOrderNow}>Order Now</button>
          <button className="btn-contact" onClick={handleContactUs}>Contact Us</button>
        </div>
      </section>

      <footer>
        <p>© 2025 Delight Restaurant | www.delightfoods.com</p>
      </footer>
    </div>
  );
}
