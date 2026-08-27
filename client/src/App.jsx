import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';

// Customer Pages
import Home from './pages/Home';
import Hotels from './pages/Hotels';
import HotelDetails from './pages/HotelDetails';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Booking from './pages/Booking';
import BookingSuccess from './pages/BookingSuccess';
import Bookings from './pages/Bookings';
import BookingDetails from './pages/BookingDetails';
import Wishlist from './pages/Wishlist';
import TravelList from './pages/TravelList';
import TravelListDetails from './pages/TravelListDetails';
import Reviews from './pages/Reviews';
import Profile from './pages/Profile';
import ProfileSettings from './pages/ProfileSettings';
import Deals from './pages/Deals';
import Experiences from './pages/Experiences';
import About from './pages/About';
import Contact from './pages/Contact';
import AddPersonalListing from './pages/AddPersonalListing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminHotels from './pages/admin/AdminHotels';
import AddHotel from './pages/admin/AddHotel';
import EditHotel from './pages/admin/EditHotel';
import AdminBookings from './pages/admin/AdminBookings';
import AdminUsers from './pages/admin/AdminUsers';
import AdminDestinations from './pages/admin/AdminDestinations';
import AdminTravelLists from './pages/admin/AdminTravelLists';
import AdminReviews from './pages/admin/AdminReviews';
import AdminSettings from './pages/admin/AdminSettings';

// Layout wrapper for customer-facing pages (Pages manage their own hero backgrounds)
const CustomerLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-[#FAFAFC]">
    <Navbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

function App() {
  return (
    <Routes>
      {/* Customer Routes with Global Navbar & Footer */}
      <Route
        path="/"
        element={
          <CustomerLayout>
            <Home />
          </CustomerLayout>
        }
      />
      <Route
        path="/hotels"
        element={
          <CustomerLayout>
            <Hotels />
          </CustomerLayout>
        }
      />
      <Route
        path="/hotels/:id"
        element={
          <CustomerLayout>
            <HotelDetails />
          </CustomerLayout>
        }
      />
      <Route
        path="/destinations"
        element={
          <CustomerLayout>
            <Destinations />
          </CustomerLayout>
        }
      />
      <Route
        path="/destinations/:id"
        element={
          <CustomerLayout>
            <DestinationDetails />
          </CustomerLayout>
        }
      />
      <Route
        path="/deals"
        element={
          <CustomerLayout>
            <Deals />
          </CustomerLayout>
        }
      />
      <Route
        path="/offers"
        element={
          <CustomerLayout>
            <Deals />
          </CustomerLayout>
        }
      />
      <Route
        path="/experiences"
        element={
          <CustomerLayout>
            <Experiences />
          </CustomerLayout>
        }
      />
      <Route
        path="/about"
        element={
          <CustomerLayout>
            <About />
          </CustomerLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <CustomerLayout>
            <Contact />
          </CustomerLayout>
        }
      />
      <Route
        path="/login"
        element={
          <CustomerLayout>
            <Login />
          </CustomerLayout>
        }
      />
      <Route
        path="/signup"
        element={
          <CustomerLayout>
            <Signup />
          </CustomerLayout>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <CustomerLayout>
            <ForgotPassword />
          </CustomerLayout>
        }
      />
      <Route
        path="/add-listing"
        element={
          <CustomerLayout>
            <AddPersonalListing />
          </CustomerLayout>
        }
      />

      {/* Protected Customer Routes */}
      <Route
        path="/booking/:hotelId"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <Booking />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/booking-success"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <BookingSuccess />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookings"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <Bookings />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookings/:id"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <BookingDetails />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/wishlist"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <Wishlist />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/travel-list"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <TravelList />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/travel-list/:id"
        element={
          <CustomerLayout>
            <TravelListDetails />
          </CustomerLayout>
        }
      />
      <Route
        path="/reviews"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <Reviews />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <Profile />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/settings"
        element={
          <ProtectedRoute>
            <CustomerLayout>
              <ProfileSettings />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Protected Routes with Dark Theme Layout */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="hotels" element={<AdminHotels />} />
        <Route path="hotels/new" element={<AddHotel />} />
        <Route path="hotels/:id/edit" element={<EditHotel />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="destinations" element={<AdminDestinations />} />
        <Route path="travel-lists" element={<AdminTravelLists />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* 404 Fallback */}
      <Route
        path="*"
        element={
          <CustomerLayout>
            <NotFound />
          </CustomerLayout>
        }
      />
    </Routes>
  );
}

export default App;
