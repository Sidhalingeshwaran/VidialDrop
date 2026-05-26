import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { QrCode, Store, BarChart3, Plus, Download, Clipboard } from 'lucide-react';
import { getHotels, saveHotel } from '../../store';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [hotels, setHotels] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // overview, shops, qr
  
  // Add Hotel Form State
  const [hotelName, setHotelName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('15-20 mins');
  const [hotelImage, setHotelImage] = useState('');
  const [onboardSuccess, setOnboardSuccess] = useState(false);

  // QR Code State
  const [selectedHostel, setSelectedHostel] = useState('Vidial Hostel');
  const [selectedBlock, setSelectedBlock] = useState('Block A');
  const [roomNumber, setRoomNumber] = useState('101');
  const [qrValue, setQrValue] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setHotels(getHotels());
  }, []);

  const handleAddHotel = (e) => {
    e.preventDefault();
    if (!hotelName || !cuisine) return;

    const newHotel = {
      name: hotelName,
      cuisine,
      deliveryTime,
      image: hotelImage || undefined,
      color: "#FF5200"
    };

    saveHotel(newHotel);
    setHotels(getHotels());
    setHotelName('');
    setCuisine('');
    setHotelImage('');
    setOnboardSuccess(true);
    setTimeout(() => setOnboardSuccess(false), 3000);
  };

  const handleGenerateQR = (e) => {
    e.preventDefault();
    // Build the query parameter URL to point to the live deployed link
    const baseUrl = "https://Sidhalingeshwaran.github.io/VidialDrop/";
    const finalUrl = `${baseUrl}#/?hostel=${encodeURIComponent(selectedHostel)}&block=${encodeURIComponent(selectedBlock)}&room=${encodeURIComponent(roomNumber)}`;
    setQrValue(finalUrl);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(qrValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-info">
          <h1>Vidial Express Admin</h1>
          <p>Hyperlocal Ecosystem Management Dashboard</p>
        </div>
      </header>

      <main className="admin-grid">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <nav className="admin-nav">
            <button 
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <BarChart3 size={20}/> Platform Overview
            </button>
            <button 
              className={`nav-item ${activeTab === 'shops' ? 'active' : ''}`}
              onClick={() => setActiveTab('shops')}
            >
              <Store size={20}/> Onboard & Manage Shops
            </button>
            <button 
              className={`nav-item ${activeTab === 'qr' ? 'active' : ''}`}
              onClick={() => setActiveTab('qr')}
            >
              <QrCode size={20}/> QR Generator
            </button>
          </nav>
        </aside>

        {/* Content Panel */}
        <div className="admin-content">
          {activeTab === 'overview' && (
            <div className="tab-pane">
              <div className="stats-row">
                <div className="stat-card card">
                  <h3>Active Subscriptions</h3>
                  <div className="stat-value">{hotels.length} Shops</div>
                </div>
                <div className="stat-card card">
                  <h3>Ecosystem Coverage</h3>
                  <div className="stat-value">5 km Radius</div>
                </div>
                <div className="stat-card card">
                  <h3>Daily Active Rooms</h3>
                  <div className="stat-value">42 active</div>
                </div>
              </div>

              <div className="card mt-lg">
                <h2>Active Restaurant Listing</h2>
                <p className="mb-md">These shops are currently visible in the Uddanapalli/Vidial Hostel zone.</p>
                <div className="shops-table">
                  {hotels.map(h => (
                    <div className="shop-list-item" key={h.id}>
                      <img src={h.image} alt={h.name} className="shop-list-img" />
                      <div className="shop-list-details">
                        <h4>{h.name}</h4>
                        <p>{h.cuisine} • Delivery {h.deliveryTime}</p>
                      </div>
                      <span className="rating-pill">⭐ {h.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'shops' && (
            <div className="tab-pane">
              <div className="grid-2col">
                {/* Form to Onboard Hotel */}
                <div className="card">
                  <h2>Onboard New Hotel</h2>
                  <p className="mb-md">Add a local kitchen to listing catalog instantly.</p>
                  
                  {onboardSuccess && (
                    <div className="alert alert-success">
                      ✓ Hotel successfully onboarded! Ready for menus.
                    </div>
                  )}

                  <form onSubmit={handleAddHotel} className="onboard-form">
                    <div className="form-group">
                      <label className="form-label">Hotel / Kitchen Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Bhaiyya's Kitchen" 
                        className="form-input"
                        value={hotelName}
                        onChange={(e) => setHotelName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Cuisines Offered</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. North Indian • Fast Food" 
                        className="form-input"
                        value={cuisine}
                        onChange={(e) => setCuisine(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Catering Delivery Speed</label>
                      <select 
                        className="form-input"
                        value={deliveryTime}
                        onChange={(e) => setDeliveryTime(e.target.value)}
                      >
                        <option>10-15 mins</option>
                        <option>15-20 mins</option>
                        <option>20-30 mins</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Cover Image URL (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="https://..." 
                        className="form-input"
                        value={hotelImage}
                        onChange={(e) => setHotelImage(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary mt-sm w-full">
                      <Plus size={18}/> Onboard Shop
                    </button>
                  </form>
                </div>

                {/* Listing Overview */}
                <div className="card">
                  <h2>Current Shops ({hotels.length})</h2>
                  <div className="shops-compact-list mt-md">
                    {hotels.map(h => (
                      <div className="compact-shop-card" key={h.id}>
                        <h4>{h.name}</h4>
                        <span className="compact-cuisine">{h.cuisine}</span>
                        <div className="compact-meta">ID: {h.id} | Delivery: {h.deliveryTime}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'qr' && (
            <div className="tab-pane">
              <div className="grid-2col">
                <div className="card">
                  <h2>QR Code Generator</h2>
                  <p className="mb-md">Generate physical sticker QR codes mapped to specific floors/rooms.</p>
                  
                  <form onSubmit={handleGenerateQR} className="qr-form-stacked">
                    <div className="form-group">
                      <label className="form-label">Target Hostel / Community</label>
                      <select 
                        className="form-input"
                        value={selectedHostel}
                        onChange={(e) => setSelectedHostel(e.target.value)}
                      >
                        <option>Vidial Hostel</option>
                        <option>Tata Electronics Quarters</option>
                        <option>Uddanapalli PG Complex</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Block / Wing</label>
                      <select 
                        className="form-input"
                        value={selectedBlock}
                        onChange={(e) => setSelectedBlock(e.target.value)}
                      >
                        <option>Block A</option>
                        <option>Block B</option>
                        <option>Block C</option>
                        <option>Floor 1</option>
                        <option>Floor 2</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Room Number</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. 104" 
                        className="form-input"
                        value={roomNumber}
                        onChange={(e) => setRoomNumber(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary w-full">
                      Generate Sticker Link
                    </button>
                  </form>
                </div>

                {/* QR Display */}
                <div className="card text-center qr-display-card">
                  {qrValue ? (
                    <div className="qr-box animate-slide-up">
                      <h3>Scan & Order Sticker</h3>
                      <p className="sticker-location">{selectedHostel} • {selectedBlock} • Room {roomNumber}</p>
                      
                      <div className="qr-render-box">
                        <QRCodeSVG value={qrValue} size={180} includeMargin={true} />
                      </div>
                      
                      <div className="sticker-action-rows mt-md">
                        <input type="text" readOnly value={qrValue} className="form-input w-full text-center" />
                        <div className="btn-row mt-sm">
                          <button onClick={copyToClipboard} className="btn btn-secondary flex-1">
                            <Clipboard size={16}/> {copied ? 'Copied!' : 'Copy Link'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="empty-state">
                      <QrCode size={48} color="var(--color-primary)"/>
                      <p>Specify the room details and click "Generate" to visualize the scan-to-order QR code sticker.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
