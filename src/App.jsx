import { Routes, Route } from 'react-router-dom';
import ScanPage from './pages/user/ScanPage';
import ShopDashboard from './pages/shop/ShopDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import './App.css';

function App() {
  return (
    <Routes>
      {/* User Flow (Mobile First) */}
      <Route path="/" element={<ScanPage />} />
      
      {/* Restaurant Owner Flow (Tablet/Desktop) */}
      <Route path="/shop" element={<ShopDashboard />} />
      
      {/* Admin Flow (Desktop) */}
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
