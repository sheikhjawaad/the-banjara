import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";
import { Toaster } from "react-hot-toast";
import GlobalRouteLoader from "./components/GlobalRouteLoader";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <GlobalRouteLoader>
                <Toaster
  position="bottom-center"
  toastOptions={{
    style: {
      background: "#111",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.1)",
    },
  }}
/>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>

            <App />
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
      </GlobalRouteLoader>
    </BrowserRouter>
  </React.StrictMode>
);
