import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Store, ChevronRight, ShoppingBag, Plus, Minus, ArrowLeft, Clock, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getHotels, getFoods, saveOrder, getOrders } from '../../store';
import './ScanPage.css';

export default function ScanPage() {
  const [searchParams] = useSearchParams();
  
  // App views: 'shops', 'menu', 'tracking'
  const [view, setView] = useState('shops'); 
  const [location, setLocation] = useState({ hostel: 'Vidial Hostel', block: 'Block A', room: '101' });

  // Data
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories
  const categories = ['All', 'Biryani', 'South Indian', 'Curry', 'Bread', 'Snacks'];

  // Cart State
  const [cart, setCart] = useState({}); // { foodId: quantity }
  const [orderTimeSlot, setOrderTimeSlot] = useState('Deliver Now');
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI, COD
  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    // 1. Detect location from QR Code parameters
    const hostel = searchParams.get('hostel');
    const block = searchParams.get('block');
    const room = searchParams.get('room');

    if (hostel && room) {
      setLocation({ hostel, block: block || 'Main', room });
    }

    // 2. Load Hotels
    setHotels(getHotels());

    // 3. Check for any active orders in LocalStorage to restore tracking if needed
    const allOrders = getOrders();
    const active = allOrders.find(o => o.status !== 'completed');
    if (active) {
      setActiveOrder(active);
      setView('tracking');
    }
  }, [searchParams]);

  // Handle Poll for Order Status updates (so restaurant changes show up in real-time)
  useEffect(() => {
    let interval;
    if (view === 'tracking' && activeOrder) {
      interval = setInterval(() => {
        const allOrders = getOrders();
        const latest = allOrders.find(o => o.id === activeOrder.id);
        if (latest) {
          setActiveOrder(latest);
          if (latest.status === 'completed') {
            clearInterval(interval);
          }
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [view, activeOrder]);

  const selectHotel = (hotel) => {
    setSelectedHotel(hotel);
    setMenuItems(getFoods(hotel.id));
    setCart({});
    setView('menu');
  };

  const updateCart = (foodId, delta) => {
    const newQty = (cart[foodId] || 0) + delta;
    if (newQty <= 0) {
      const copy = { ...cart };
      delete copy[foodId];
      setCart(copy);
    } else {
      setCart({ ...cart, [foodId]: newQty });
    }
  };

  const getCartTotal = () => {
    let total = 0;
    Object.keys(cart).forEach(id => {
      const food = menuItems.find(f => f.id === id);
      if (food) total += food.price * cart[id];
    });
    return total;
  };

  const getCartCount = () => {
    let count = 0;
    Object.values(cart).forEach(qty => count += qty);
    return count;
  };

  const handlePlaceOrder = () => {
    const items = Object.keys(cart).map(id => {
      const food = menuItems.find(f => f.id === id);
      return {
        id,
        name: food.name,
        price: food.price,
        quantity: cart[id]
      };
    });

    const newOrder = {
      hotelId: selectedHotel.id,
      location,
      items,
      total: getCartTotal(),
      timeSlot: orderTimeSlot,
      paymentMethod
    };

    const order = saveOrder(newOrder);
    setActiveOrder(order);
    setView('tracking');
  };

  const filteredMenu = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(f => f.category === selectedCategory);

  return (
    <div className="container">
      {/* 1. SHOPS VIEW */}
      {view === 'shops' && (
        <div className="view-pane animate-slide-up">
          <header className="user-header">
            <div className="location-bar">
              <div className="loc-icon-bg">
                <MapPin size={18} color="white" />
              </div>
              <div className="loc-info">
                <span className="loc-title">QR MAPPED ROOM</span>
                <span className="loc-value">{location.hostel}, Room {location.room}</span>
              </div>
            </div>
            <div className="promo-banner">
              <Sparkles size={24} color="#FFF500" className="pulse"/>
              <div className="promo-text">
                <h3>FREE DELIVERY WITHIN 5KM</h3>
                <p>Uddanapalli Micro-Ecosystem</p>
              </div>
            </div>
          </header>

          <main className="user-main">
            {/* Category horizontal scroll */}
            <div className="category-scroll">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="shops-section mt-md">
              <h2 className="user-section-title">Shops Around You</h2>
              <div className="shops-list">
                {hotels.map(h => (
                  <div key={h.id} className="user-shop-card card" onClick={() => selectHotel(h)}>
                    <img src={h.image} alt={h.name} className="user-shop-img" />
                    <div className="user-shop-details">
                      <div className="shop-title-row">
                        <h3>{h.name}</h3>
                        <span className="user-rating-pill">⭐ {h.rating}</span>
                      </div>
                      <p className="cuisine-text">{h.cuisine}</p>
                      <div className="shop-meta-row">
                        <span className="del-time-badge"><Clock size={12}/> {h.deliveryTime}</span>
                        <span className="free-del-tag">FREE Delivery</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      )}

      {/* 2. SHOP MENU VIEW */}
      {view === 'menu' && selectedHotel && (
        <div className="view-pane animate-slide-up">
          <header className="menu-header">
            <button className="back-btn" onClick={() => setView('shops')}>
              <ArrowLeft size={20}/>
            </button>
            <div className="menu-header-details">
              <h2>{selectedHotel.name}</h2>
              <p>{selectedHotel.cuisine}</p>
            </div>
          </header>

          <main className="menu-main">
            {/* Category horizontal selector in menu */}
            <div className="category-scroll border-bottom">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="food-list">
              {filteredMenu.length === 0 ? (
                <div className="empty-state">
                  <p>No items in this category.</p>
                </div>
              ) : (
                filteredMenu.map(f => (
                  <div className="food-item-row" key={f.id}>
                    <div className="food-info">
                      <span className={f.isVeg ? "badge-veg" : "badge-nonveg"}>
                        {f.isVeg ? "Veg" : "Non-Veg"}
                      </span>
                      <h3>{f.name}</h3>
                      <p className="price-tag">₹{f.price}</p>
                      <p className="food-desc-text">{f.description}</p>
                    </div>
                    <div className="food-action">
                      {f.image && <img src={f.image} alt={f.name} className="food-row-img" />}
                      {cart[f.id] ? (
                        <div className="qty-selector">
                          <button onClick={() => updateCart(f.id, -1)}><Minus size={14}/></button>
                          <span>{cart[f.id]}</span>
                          <button onClick={() => updateCart(f.id, 1)}><Plus size={14}/></button>
                        </div>
                      ) : (
                        <button onClick={() => updateCart(f.id, 1)} className="add-btn-tactile">
                          ADD
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Sticky Checkout Bar */}
            {getCartCount() > 0 && (
              <div className="checkout-sticky-footer">
                <div className="cart-summary">
                  <div>
                    <span className="item-count">{getCartCount()} items</span>
                    <h3 className="cart-price">₹{getCartTotal()}</h3>
                  </div>
                  <span className="checkout-location-tag">To Room {location.room}</span>
                </div>

                <div className="checkout-options mt-sm">
                  {/* Time slot ordering */}
                  <div className="option-row">
                    <span className="option-label"><Clock size={14}/> Time Slot:</span>
                    <div className="option-selectors">
                      <button 
                        className={`opt-btn ${orderTimeSlot === 'Deliver Now' ? 'active' : ''}`}
                        onClick={() => setOrderTimeSlot('Deliver Now')}
                      >
                        Now
                      </button>
                      <button 
                        className={`opt-btn ${orderTimeSlot === '8:00-8:15 PM' ? 'active' : ''}`}
                        onClick={() => setOrderTimeSlot('8:00-8:15 PM')}
                      >
                        8:00 PM Slot
                      </button>
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="option-row">
                    <span className="option-label"><ShieldCheck size={14}/> Payment:</span>
                    <div className="option-selectors">
                      <button 
                        className={`opt-btn ${paymentMethod === 'UPI' ? 'active' : ''}`}
                        onClick={() => setPaymentMethod('UPI')}
                      >
                        UPI
                      </button>
                      <button 
                        className={`opt-btn ${paymentMethod === 'COD' ? 'active' : ''}`}
                        onClick={() => setPaymentMethod('COD')}
                      >
                        COD
                      </button>
                    </div>
                  </div>
                </div>

                <button onClick={handlePlaceOrder} className="btn btn-primary w-full checkout-action-btn mt-md">
                  Place Order <ShoppingBag size={18}/>
                </button>
              </div>
            )}
          </main>
        </div>
      )}

      {/* 3. ORDER TRACKING VIEW */}
      {view === 'tracking' && activeOrder && (
        <div className="view-pane animate-slide-up tracking-pane">
          <header className="tracking-header">
            <h2>Order Placed Successfully!</h2>
            <p className="tracking-sub">ID: #ID-{activeOrder.id} • Room {location.room}</p>
          </header>

          <main className="tracking-main text-center">
            <div className="tracking-graphic mt-lg">
              <div className={`status-pulse-ring ${activeOrder.status}`}>
                <ShoppingBag size={48} color="white" />
              </div>
              <h2 className="status-label mt-md">
                {activeOrder.status === 'pending' && 'Waiting for restaurant...'}
                {activeOrder.status === 'preparing' && 'Kitchen is preparing your meal!'}
                {activeOrder.status === 'ready' && 'Order is out for delivery!'}
                {activeOrder.status === 'completed' && 'Delivered successfully!'}
              </h2>
              <p className="estimated-del-time mt-sm">
                {activeOrder.status === 'completed' 
                  ? 'Hope you enjoyed your meal!' 
                  : `Estimated arrival: ${orderTimeSlot === 'Deliver Now' ? '15-20 mins' : orderTimeSlot}`}
              </p>
            </div>

            {/* Stepper tracking tracker */}
            <div className="stepper-box mt-xl">
              <div className={`step-item ${activeOrder.status !== 'completed' ? 'active' : ''}`}>
                <div className="step-circle">1</div>
                <span>Order Placed</span>
              </div>
              <div className={`step-item ${['preparing', 'ready', 'completed'].includes(activeOrder.status) ? 'active' : ''}`}>
                <div className="step-circle">2</div>
                <span>Kitchen Preparing</span>
              </div>
              <div className={`step-item ${['ready', 'completed'].includes(activeOrder.status) ? 'active' : ''}`}>
                <div className="step-circle">3</div>
                <span>Out for Delivery</span>
              </div>
            </div>

            {/* Bill Summary */}
            <div className="card mt-xl text-left">
              <h3>Order Summary</h3>
              <ul className="order-items mt-sm">
                {activeOrder.items.map((item, idx) => (
                  <li key={idx} className="flex-between">
                    <span>{item.quantity}x {item.name}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </li>
                ))}
              </ul>
              <div className="total-border mt-md pt-sm flex-between font-bold">
                <span>Grand Total:</span>
                <span className="text-primary">₹{activeOrder.total}</span>
              </div>
            </div>

            {activeOrder.status === 'completed' && (
              <button 
                onClick={() => {
                  setView('shops');
                  setActiveOrder(null);
                }} 
                className="btn btn-primary w-full mt-xl"
              >
                Back to Shops
              </button>
            )}
          </main>
        </div>
      )}
    </div>
  );
}
