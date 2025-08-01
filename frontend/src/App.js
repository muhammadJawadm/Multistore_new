import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "./components/ui/toaster";

// Layout Components
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";

// Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Stores from "./pages/Stores";
import StoreDetail from "./pages/StoreDetail";
import Cart from "./pages/Cart";
import CustomerLogin from "./pages/auth/CustomerLogin";
import CustomerSignup from "./pages/auth/CustomerSignup";
import SellerLogin from "./pages/auth/SellerLogin";
import SellerSignup from "./pages/auth/SellerSignup";
import Dashboard from "./pages/seller/Dashboard";
import AddProduct from "./pages/seller/AddProduct";
import EditProduct from "./pages/seller/EditProduct";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateStore from "./pages/seller/CreateStore";
import DashboardRedirect from "./components/DashboardRedirect";

function App() {
  // ...existing code...
  // Add redirect logic after login based on user.role
  // This can be done in SellerLogin.js and CustomerLogin.js, but here's a global fallback route:
  // Add a catch-all route to redirect based on user.role
  // You may want to add this at the end of your <Routes>
  // ...existing code...
  return (
    <div className="App min-h-screen flex flex-col">
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Navbar />
            <main className="flex-1">
              <Routes>
                {/* ...existing routes... */}
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/stores" element={<Stores />} />
                <Route path="/stores/:id" element={<StoreDetail />} />
                {/* Customer Auth Routes */}
                <Route path="/customer/login" element={<CustomerLogin />} />
                <Route path="/customer/signup" element={<CustomerSignup />} />
                {/* Seller Auth Routes */}
                <Route path="/seller/login" element={<SellerLogin />} />
                <Route path="/seller/signup" element={<SellerSignup />} />
                {/* Customer Protected Routes */}
                <Route path="/cart" element={<ProtectedRoute requiredRole="customer"><Cart /></ProtectedRoute>} />
                <Route path="/customer/dashboard" element={<ProtectedRoute requiredRole="customer"><CustomerDashboard /></ProtectedRoute>} />
                {/* Seller Protected Routes */}
                <Route path="/dashboard" element={<ProtectedRoute requiredRole="seller"><Dashboard /></ProtectedRoute>} />
                <Route path="/dashboard/add" element={<ProtectedRoute requiredRole="seller"><AddProduct /></ProtectedRoute>} />
                <Route path="/dashboard/edit/:id" element={<ProtectedRoute requiredRole="seller"><EditProduct /></ProtectedRoute>} />
                <Route path="/dashboard/create-store" element={<ProtectedRoute requiredRole="seller"><CreateStore /></ProtectedRoute>} />
                {/* Fallback route: redirect to correct dashboard based on user.role */}
                <Route path="/dashboard-redirect" element={<DashboardRedirect />} />
              </Routes>
            </main>
            <Footer />
            <Toaster />
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;