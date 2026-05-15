import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { QrCode, MapPin, ChevronRight, Store } from 'lucide-react';
import './ScanPage.css';

export default function ScanPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);

  useEffect(() => {
    // Simulated parsing of ?hostel=vidial&block=A&room=201
    const hostel = searchParams.get('hostel');
    const block = searchParams.get('block');
    const room = searchParams.get('room');

    if (hostel && room) {
      setLocation({ hostel, block: block || 'Main', room });
    } else {
      // For testing, default to Vidial
      setLocation({ hostel: 'Vidial Hostel', block: 'A', room: '101' });
    }
  }, [searchParams]);

  return (
    <div className="container">
      <header className="scan-header">
        <div className="location-pill animate-slide-up">
          <MapPin size={16} className="text-primary" />
          <span>
            {location ? `${location.hostel}, Room ${location.room}` : 'Detecting location...'}
          </span>
        </div>
      </header>

      <main className="scan-main">
        <div className="welcome-section animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h1>Hungry?</h1>
          <p>Order food directly to your room. No calls needed.</p>
        </div>

        <div className="shops-section animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="section-title">Nearby Shops</h2>
          
          {/* Mock Shop Card */}
          <div className="shop-card card" onClick={() => navigate('/shop/menu/1')}>
            <div className="shop-info">
              <div className="shop-icon">
                <Store size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h3>Bhaiyya's Kitchen</h3>
                <p>North Indian • Fast Food</p>
                <span className="delivery-time">15-20 mins delivery</span>
              </div>
            </div>
            <ChevronRight size={20} color="var(--color-text-secondary)" />
          </div>

          <div className="shop-card card" onClick={() => navigate('/shop/menu/2')}>
            <div className="shop-info">
              <div className="shop-icon" style={{ backgroundColor: '#e3f2fd' }}>
                <Store size={24} color="#1976d2" />
              </div>
              <div>
                <h3>South Cafe</h3>
                <p>Dosa • Meals</p>
                <span className="delivery-time">10-15 mins delivery</span>
              </div>
            </div>
            <ChevronRight size={20} color="var(--color-text-secondary)" />
          </div>
        </div>
      </main>
    </div>
  );
}
