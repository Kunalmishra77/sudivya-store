// src/App.tsx
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/custom.css";

import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartNotification from "./components/CartNotification";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth Pages (non-lazy)
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

// Lazy load pages
const HomePage = lazy(() => import("./pages/HomePage"));
const ShopPage = lazy(() => import("./pages/ShopPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const ProfilePage = lazy(() => import("./pages/auth/ProfilePage"));
const CheckoutPage = lazy(() => import("./pages/ChechoutPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));

// Profile sub-pages
const EditProfilePage = lazy(() => import("./pages/profile/EditProfile"));
const WishlistPage = lazy(() => import("./pages/profile/WishlistPage"));
const PaymentPage = lazy(() => import("./pages/profile/Payment"));
const PremiumPurchasePage = lazy(() => import("./pages/profile/Premium"));
const ChangePasswordPage = lazy(() => import("./pages/profile/ChangePassword"));

// Policy Pages
const ShippingPolicy = lazy(() => import("./pages/ShippingPolicy"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const ReturnsPolicy = lazy(() => import("./pages/ReturnsRefunds"));

function App() {
  return (
    <div className="app-container d-flex flex-column min-vh-100">
      <Navbar />
      <CartNotification />

      <main className="flex-grow-1">
        <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />

            {/* Policy Routes */}
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/returns-policy" element={<ReturnsPolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />

            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/edit"
              element={
                <ProtectedRoute>
                  <EditProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/wishlist"
              element={
                <ProtectedRoute>
                  <WishlistPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/payment"
              element={
                <ProtectedRoute>
                  <PaymentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/premium"
              element={
                <ProtectedRoute>
                  <PremiumPurchasePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile/change-password"
              element={
                <ProtectedRoute>
                  <ChangePasswordPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
