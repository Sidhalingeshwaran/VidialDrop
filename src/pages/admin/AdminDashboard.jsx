import React from 'react';
import { QrCode, Users, Store, BarChart3 } from 'lucide-react';
import './AdminDashboard.css';

export default function AdminDashboard() {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-info">
          <h1>Vidial Express Admin</h1>
          <p>Platform Overview</p>
        </div>
      </header>

      <main className="admin-grid">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <nav className="admin-nav">
            <a href="#" className="nav-item active"><BarChart3 size={20}/> Overview</a>
            <a href="#" className="nav-item"><Store size={20}/> Manage Shops</a>
            <a href="#" className="nav-item"><QrCode size={20}/> Generate QRs</a>
            <a href="#" className="nav-item"><Users size={20}/> Users</a>
          </nav>
        </aside>

        {/* Content */}
        <div className="admin-content">
          <div className="stats-row">
            <div className="stat-card card">
              <h3>Today's Orders</h3>
              <div className="stat-value">142</div>
            </div>
            <div className="stat-card card">
              <h3>Active Shops</h3>
              <div className="stat-value">5</div>
            </div>
            <div className="stat-card card">
              <h3>Avg Delivery</h3>
              <div className="stat-value">18m</div>
            </div>
          </div>

          <div className="card mt-lg">
            <h2>QR Code Generator</h2>
            <p className="mb-md">Generate custom QR codes for specific hostel blocks and rooms.</p>
            <div className="qr-form">
              <select className="form-input">
                <option>Vidial Hostel</option>
                <option>Tata Electronics Qtrs</option>
              </select>
              <select className="form-input">
                <option>Block A</option>
                <option>Block B</option>
                <option>Block C</option>
              </select>
              <input type="text" placeholder="Room Number (e.g. 201)" className="form-input" />
              <button className="btn btn-primary"><QrCode size={18}/> Generate QR</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
