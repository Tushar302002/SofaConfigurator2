import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { useLoader } from "./hooks/useLoader";
import LoadingScreen from "./components/LoadingScreen";
import CartPage from "./pages/CartPage";
import ConfiguratorPage from "./pages/ConfiguratorPage";

function App() {
  const { loading } = useLoader();

  if (loading) return <LoadingScreen />;

  return (
    <Router>
      <Routes>
        {/* MAIN 3D CONFIGURATOR */}
        <Route path="/" element={<ConfiguratorPage />} />

        {/* Cart PAGE */}
        <Route path="/cart" element={<CartPage />} />

        {/* OPTIONAL: 404 FALLBACK */}
        <Route path="*" element={<ConfiguratorPage />} />
      </Routes>
    </Router>
  );
}

export default App;
