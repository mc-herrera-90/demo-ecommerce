
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './modules/layouts/Layout';

import Home from './modules/home/pages/HomePage';
import ProductPage from './modules/products/pages/ProductPage';
import LoginPage from './modules/auth/pages/LoginPage';
import RegisterPage from './modules/auth/pages/RegisterPage';
import CartDetails from './modules/products/pages/CartDetail';

function App() {
  return (
   <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/cart-details" element={<CartDetails />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
