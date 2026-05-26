import React, { useState, useEffect } from 'react';
import { ChefHat, Clock, CheckCircle, Plus, BookOpen, Layers, ShoppingBag } from 'lucide-react';
import { getHotels, getFoods, saveFood, getOrders, updateOrderStatus } from '../../store';
import './ShopDashboard.css';

export default function ShopDashboard() {
  const [hotels, setHotels] = useState([]);
  const [selectedHotelId, setSelectedHotelId] = useState('');
  const [activeTab, setActiveTab] = useState('orders'); // orders, menu
  
  // Menu items list & form
  const [foods, setFoods] = useState([]);
  const [foodName, setFoodName] = useState('');
  const [foodPrice, setFoodPrice] = useState('');
  const [foodCategory, setFoodCategory] = useState('Biryani');
  const [foodDescription, setFoodDescription] = useState('');
  const [isVeg, setIsVeg] = useState(true);
  const [addFoodSuccess, setAddFoodSuccess] = useState(false);

  // Orders list
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const list = getHotels();
    setHotels(list);
    if (list.length > 0) {
      setSelectedHotelId(list[0].id);
    }
  }, []);

  useEffect(() => {
    if (selectedHotelId) {
      setFoods(getFoods(selectedHotelId));
      setOrders(getOrders(selectedHotelId));
    }
  }, [selectedHotelId]);

  // Refresh orders list
  const refreshOrders = () => {
    setOrders(getOrders(selectedHotelId));
  };

  const handleAddFood = (e) => {
    e.preventDefault();
    if (!foodName || !foodPrice) return;

    const newFood = {
      hotelId: selectedHotelId,
      name: foodName,
      price: Number(foodPrice),
      category: foodCategory,
      isVeg,
      description: foodDescription,
      image: isVeg 
        ? "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60" // Veg bowl
        : "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60" // Biryani
    };

    saveFood(newFood);
    setFoods(getFoods(selectedHotelId));
    setFoodName('');
    setFoodPrice('');
    setFoodDescription('');
    setAddFoodSuccess(true);
    setTimeout(() => setAddFoodSuccess(false), 3000);
  };

  const handleUpdateStatus = (orderId, status) => {
    updateOrderStatus(orderId, status);
    refreshOrders();
  };

  const selectedHotel = hotels.find(h => h.id === selectedHotelId) || {};

  // Group orders by status
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const preparingOrders = orders.filter(o => o.status === 'preparing');
  const readyOrders = orders.filter(o => o.status === 'ready' || o.status === 'completed');

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-info">
          <div className="shop-selector-row">
            <h1>Shop Portal:</h1>
            <select 
              className="shop-select-dropdown"
              value={selectedHotelId}
              onChange={(e) => setSelectedHotelId(e.target.value)}
            >
              {hotels.map(h => (
                <option key={h.id} value={h.id}>{h.name}</option>
              ))}
            </select>
          </div>
          <p className="shop-sub-info">{selectedHotel.cuisine} • Serving Micro-community</p>
        </div>
        <div className="header-actions">
          <button 
            className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('orders')}
          >
            <ShoppingBag size={18}/> Live Orders ({orders.length})
          </button>
          <button 
            className={`btn ${activeTab === 'menu' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('menu')}
          >
            <BookOpen size={18}/> Manage Menu ({foods.length})
          </button>
        </div>
      </header>

      {activeTab === 'orders' ? (
        <main className="dashboard-grid">
          {/* Column 1: Pending */}
          <div className="column column-new">
            <div className="column-header">
              <h2>New Requests ({pendingOrders.length})</h2>
            </div>
            
            {pendingOrders.length === 0 ? (
              <div className="empty-state">
                <ChefHat size={36} color="#D1D5DB"/>
                <p>No new orders yet</p>
              </div>
            ) : (
              pendingOrders.map(o => (
                <div className="order-card card animate-slide-up" key={o.id}>
                  <div className="order-header">
                    <span className="order-id">#ID-{o.id}</span>
                    <span className="order-time">{o.time}</span>
                  </div>
                  <div className="order-location">
                    <strong>{o.location.hostel}</strong><br/>
                    Block: {o.location.block} • Room {o.location.room}
                  </div>
                  <ul className="order-items">
                    {o.items.map((item, idx) => (
                      <li key={idx}>{item.quantity}x {item.name} <span className="item-price">₹{item.price * item.quantity}</span></li>
                    ))}
                  </ul>
                  <div className="order-total-row">
                    <span>Total Bill:</span>
                    <strong>₹{o.total}</strong>
                  </div>
                  <div className="order-actions">
                    <button 
                      onClick={() => handleUpdateStatus(o.id, 'preparing')} 
                      className="btn btn-primary w-full"
                    >
                      Accept & Prepare
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Column 2: Preparing */}
          <div className="column column-prep">
            <div className="column-header">
              <h2>Preparing ({preparingOrders.length})</h2>
            </div>

            {preparingOrders.length === 0 ? (
              <div className="empty-state">
                <Clock size={36} color="#D1D5DB"/>
                <p>No meals in preparation</p>
              </div>
            ) : (
              preparingOrders.map(o => (
                <div className="order-card card animate-slide-up" key={o.id}>
                  <div className="order-header">
                    <span className="order-id">#ID-{o.id}</span>
                    <span className="timer text-warning"><Clock size={14}/> 10m left</span>
                  </div>
                  <div className="order-location">
                    <strong>{o.location.hostel}</strong><br/>
                    Block: {o.location.block} • Room {o.location.room}
                  </div>
                  <ul className="order-items">
                    {o.items.map((item, idx) => (
                      <li key={idx}>{item.quantity}x {item.name}</li>
                    ))}
                  </ul>
                  <div className="order-actions">
                    <button 
                      onClick={() => handleUpdateStatus(o.id, 'ready')}
                      className="btn btn-primary w-full"
                      style={{ background: 'var(--grad-veg)' }}
                    >
                      Mark Ready for Pickup
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Column 3: Ready/Dispatched */}
          <div className="column column-ready">
            <div className="column-header">
              <h2>Completed / Out ({readyOrders.length})</h2>
            </div>

            {readyOrders.length === 0 ? (
              <div className="empty-state">
                <CheckCircle size={36} color="#D1D5DB"/>
                <p>No dispatched orders</p>
              </div>
            ) : (
              readyOrders.map(o => (
                <div className="order-card card animate-slide-up completed-card" key={o.id}>
                  <div className="order-header">
                    <span className="order-id">#ID-{o.id}</span>
                    <span className="order-status-tag">{o.status}</span>
                  </div>
                  <div className="order-location">
                    <strong>{o.location.hostel}</strong><br/>
                    Block: {o.location.block} • Room {o.location.room}
                  </div>
                  <ul className="order-items">
                    {o.items.map((item, idx) => (
                      <li key={idx}>{item.quantity}x {item.name}</li>
                    ))}
                  </ul>
                  {o.status === 'ready' && (
                    <div className="order-actions">
                      <button 
                        onClick={() => handleUpdateStatus(o.id, 'completed')}
                        className="btn btn-secondary w-full"
                      >
                        Complete Order
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </main>
      ) : (
        <main className="menu-grid">
          {/* Add Item Form */}
          <div className="card">
            <h2>Add Food Item</h2>
            <p className="mb-md">Introduce a new meal option to the digital menu instantly.</p>

            {addFoodSuccess && (
              <div className="alert alert-success">
                ✓ Food item successfully added to menu!
              </div>
            )}

            <form onSubmit={handleAddFood} className="menu-form">
              <div className="form-group">
                <label className="form-label">Dish Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Paneer Tikka Dosa" 
                  className="form-input"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                />
              </div>
              
              <div className="grid-2col-compact">
                <div className="form-group">
                  <label className="form-label">Price (₹)</label>
                  <input 
                    type="number" 
                    required 
                    placeholder="₹ 120" 
                    className="form-input"
                    value={foodPrice}
                    onChange={(e) => setFoodPrice(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select 
                    className="form-input"
                    value={foodCategory}
                    onChange={(e) => setFoodCategory(e.target.value)}
                  >
                    <option>Biryani</option>
                    <option>Curry</option>
                    <option>Bread</option>
                    <option>South Indian</option>
                    <option>Dessert</option>
                    <option>Snacks</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Food Type</label>
                <div className="veg-nonveg-toggle">
                  <button 
                    type="button" 
                    className={`toggle-btn veg ${isVeg ? 'active' : ''}`}
                    onClick={() => setIsVeg(true)}
                  >
                    Veg
                  </button>
                  <button 
                    type="button" 
                    className={`toggle-btn nonveg ${!isVeg ? 'active' : ''}`}
                    onClick={() => setIsVeg(false)}
                  >
                    Non-Veg
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Brief Description</label>
                <textarea 
                  placeholder="Spicy, delicious..." 
                  className="form-input"
                  rows="3"
                  style={{ resize: 'none' }}
                  value={foodDescription}
                  onChange={(e) => setFoodDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary w-full mt-sm">
                <Plus size={18}/> Publish Dish
              </button>
            </form>
          </div>

          {/* Menu Catalog List */}
          <div className="card">
            <h2>Current Menu Catalogue ({foods.length} items)</h2>
            <div className="menu-list mt-md">
              {foods.map(f => (
                <div className="menu-item-card" key={f.id}>
                  <div className="menu-item-body">
                    <span className={f.isVeg ? "badge-veg" : "badge-nonveg"}>
                      {f.isVeg ? "Veg" : "Non-Veg"}
                    </span>
                    <h4>{f.name}</h4>
                    <p className="menu-price">₹{f.price}</p>
                    <p className="menu-desc">{f.description || 'No description provided.'}</p>
                  </div>
                  <span className="category-pill">{f.category}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
