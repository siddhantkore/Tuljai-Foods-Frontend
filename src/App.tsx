import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/AdminLayout';
import ProtectedAdminRoute from './components/ProtectedAdminRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import FestivalOrder from './pages/FestivalOrder';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Profile from './pages/Profile';
import AdminProducts from './pages/AdminProducts';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminCarriers from './pages/AdminCarriers';
import AdminShipments from './pages/AdminShipments';
import AdminCategories from './pages/AdminCategories';
import AdminDiscounts from './pages/AdminDiscounts';
import AdminFestivalOrders from './pages/AdminFestivalOrders';
import AdminAnalytics from './pages/AdminAnalytics';
import Register from './pages/Register';
import TrackOrder from './pages/TrackOrder';

function App() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={
          <>
            <Header />
            <main className="flex-1">
              <Home />
            </main>
            <Footer />
          </>
        } />
        <Route path="/products" element={
          <>
            <Header />
            <main className="flex-1">
              <Products />
            </main>
            <Footer />
          </>
        } />
        <Route path="/products/:id" element={
          <>
            <Header />
            <main className="flex-1">
              <ProductDetail />
            </main>
            <Footer />
          </>
        } />
        <Route path="/festival-order" element={
          <>
            <Header />
            <main className="flex-1">
              <FestivalOrder />
            </main>
            <Footer />
          </>
        } />
        <Route path="/cart" element={
          <>
            <Header />
            <main className="flex-1">
              <Cart />
            </main>
            <Footer />
          </>
        } />
        <Route path="/login" element={
          <>
            <Header />
            <main className="flex-1">
              <Login />
            </main>
            <Footer />
          </>
        } />
        <Route path="/register" element={
          <>
            <Header />
            <main className="flex-1">
              <Register />
            </main>
            <Footer />
          </>
        } />
        <Route path="/track-order" element={
          <>
            <Header />
            <main className="flex-1">
              <TrackOrder />
            </main>
            <Footer />
          </>
        } />
        <Route path="/profile" element={
          <>
            <Header />
            <main className="flex-1">
              <Profile />
            </main>
            <Footer />
          </>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="carriers" element={<AdminCarriers />} />
          <Route path="shipments" element={<AdminShipments />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="discounts" element={<AdminDiscounts />} />
          <Route path="festival-orders" element={<AdminFestivalOrders />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          {/* Add more admin routes here as needed */}
        </Route>
      </Routes>
    </div>
  );
}

export default App;