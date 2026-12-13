
import { useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";
import ItineraryPage from "./pages/ItineraryPage";
import BudgetPage from "./pages/BudgetPage";
import CheckoutPage from "./pages/CheckoutPage";
import PreferencesPage from "./pages/PreferencesPage";

import { selectTheme } from "./features/preferences/preferencesSlice";
import { useAppSelector } from "./app/hooks";

export default function App() {
  const location = useLocation();

  // Read the theme using our typed Redux hook.
  const theme = useAppSelector(selectTheme);

  // Check whether the current route is the checkout page.
  const isCheckoutPage = location.pathname === "/checkout";

  // Update the document's dark mode class when the theme changes.
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);

  return (
    <>
      <Header />

      {!isCheckoutPage && <Sidebar />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/itinerary" element={<ItineraryPage />} />
        <Route path="/budget" element={<BudgetPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/preferences" element={<PreferencesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
