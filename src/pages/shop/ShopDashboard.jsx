import React from 'react';
import { ChefHat, Clock, CheckCircle } from 'lucide-react';
import './ShopDashboard.css';

export default function ShopDashboard() {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-info">
          <h1>Bhaiyya's Kitchen Dashboard</h1>
          <span className="status-badge online">Accepting Orders</span>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">Busy Mode</button>
        </div>
      </header>

      <main className="dashboard-grid">
        <div className="column column-new">
          <h2>New Orders (2)</h2>
          
          <div className="order-card card">
            <div className="order-header">
              <span className="order-id">#1042</span>
              <span className="order-time">2 mins ago</span>
            </div>
            <div className="order-location">
              <strong>Vidial Hostel</strong> • Room 201 (Block A)
            </div>
            <ul className="order-items">
              <li>2x Chicken Biryani</li>
              <li>1x Coke</li>
            </ul>
            <div className="order-actions">
              <button className="btn btn-primary w-full">Accept Order (20m)</button>
            </div>
          </div>
          
        </div>

        <div className="column column-prep">
          <h2>Preparing (1)</h2>
          
          <div className="order-card card">
            <div className="order-header">
              <span className="order-id">#1041</span>
              <span className="timer text-warning"><Clock size={14}/> 12m left</span>
            </div>
            <div className="order-location">
              <strong>Tata Electronics Qtrs</strong> • Block B, R-12
            </div>
            <ul className="order-items">
              <li>1x Paneer Butter Masala</li>
              <li>4x Roti</li>
            </ul>
            <div className="order-actions">
              <button className="btn btn-secondary w-full">Mark Ready</button>
            </div>
          </div>
        </div>

        <div className="column column-ready">
          <h2>Ready for Delivery (0)</h2>
          <div className="empty-state">
            <CheckCircle size={32} color="var(--color-text-secondary)" />
            <p>No orders ready right now</p>
          </div>
        </div>
      </main>
    </div>
  );
}
