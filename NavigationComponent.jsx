
import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import App from "./App";
import SingleProductView from "./SingleProductView";
import PhotoGallery from "./PhotoGallery";

const NavigationComponent = () => {
  return (
    <>
      <nav className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex gap-6">
          <Link to="/" className="font-semibold hover:text-blue-200 transition">
            Products
          </Link>
          <Link to="/photos" className="font-semibold hover:text-blue-200 transition">
            Photos
          </Link>
        </div>
      </nav>
      <Routes>
        <Route
          index
          element={<App />}
        />

        <Route
          path="/product/:id"
          element={<SingleProductView />}
        />

        <Route
          path="/photos"
          element={<PhotoGallery />}
        />
      </Routes>
    </>
  );
};

export default NavigationComponent;
