
import { useState } from "react";
import type { FormEvent, MouseEvent } from "react";

import {
  Compass,
  ArrowUpRight,
  LogOut,
  UserRound,
  X,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

import { selectTheme } from "../../features/preferences/preferencesSlice";
import { useAppSelector } from "../../app/hooks";
import { useAuth } from "../../context/useAuth";

export default function Header() {
  const location = useLocation();
  const theme = useAppSelector(selectTheme);

  const { user, isAuthenticated, login, logout } = useAuth();

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loginError, setLoginError] = useState("");

  const isHome = location.pathname === "/";
  const isDark = theme === "dark";

  const headerStyle = isHome
    ? "bg-transparent text-white"
    : isDark
      ? "bg-[#242424] text-white border-b border-[#383838]"
      : "bg-white text-[#302B31] border-b border-[#E9E4DC]";

  // Return the correct navigation styles for each route.
  const navClass = (path: string): string => {
    const isActive = location.pathname === path;

    if (isHome) {
      return isActive
        ? "text-white font-semibold"
        : "text-white/75 hover:text-white";
    }

    return isActive
      ? "text-[#B85C46] font-semibold"
      : isDark
        ? "text-white/75 hover:text-white"
        : "text-[#77716D] hover:text-[#B85C46]";
  };

  // Handle login form submission.
  const handleLogin = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const result = login(name, email);

    if (!result.success) {
      setLoginError(result.message);
      return;
    }

    setLoginError("");
    setName("");
    setEmail("");
    setIsLoginOpen(false);
  };

  // Log out the current user.
  const handleLogout = (): void => {
    logout();
  };

  // Close the login modal and reset its form.
  const closeLogin = (): void => {
    setIsLoginOpen(false);
    setLoginError("");
    setName("");
    setEmail("");
  };

  // Prevent clicks inside the modal from closing it.
  const handleModalClick = (
    event: MouseEvent<HTMLDivElement>
  ): void => {
    event.stopPropagation();
  };

  return (
    <>
      <header
        className={`absolute left-0 right-0 top-0 z-30 ${headerStyle}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Compass size={27} />

            <span className="text-lg font-bold tracking-tight">
              Rwanda Explorer Trips
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 text-sm lg:flex">
            <Link
              to="/destinations"
              className={navClass("/destinations")}
            >
              Destinations
            </Link>

            <Link
              to="/itinerary"
              className={navClass("/itinerary")}
            >
              My itinerary
            </Link>

            <Link
              to="/budget"
              className={navClass("/budget")}
            >
              Budget
            </Link>

            <Link
              to="/#about"
              className={
                isHome
                  ? "text-white/75 hover:text-white"
                  : isDark
                    ? "text-white/75 hover:text-white"
                    : "text-[#77716D] hover:text-[#B85C46]"
              }
            >
              About
            </Link>
          </nav>

          {/* Authentication and Checkout */}
          <div className="flex items-center gap-3">
            <Link
              to="/checkout"
              className="hidden items-center gap-2 rounded-full bg-[#B85C46] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#984833] sm:flex"
            >
              Checkout
              <ArrowUpRight size={16} />
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="hidden items-center gap-2 text-sm font-medium sm:flex">
                  <UserRound size={17} />
                  {user?.name}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Log out"
                  className="flex items-center gap-2 rounded-full border border-current/20 px-3 py-2 text-sm transition hover:bg-black/5"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:inline">
                    Logout
                  </span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                className="rounded-full border border-current/30 px-4 py-2 text-sm font-semibold transition hover:bg-black/5"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {isLoginOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={closeLogin}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            className={`relative w-full max-w-md rounded-2xl p-7 shadow-xl ${
              isDark
                ? "bg-[#242424] text-white"
                : "bg-white text-[#302B31]"
            }`}
            onClick={handleModalClick}
          >
            <button
              type="button"
              onClick={closeLogin}
              aria-label="Close login dialog"
              className="absolute right-5 top-5 rounded-full p-2 transition hover:bg-black/5"
            >
              <X size={19} />
            </button>

            <h2
              id="login-title"
              className="text-2xl font-bold"
            >
              Welcome to Rwanda Explorer
            </h2>

            <p className="mt-2 text-sm opacity-70">
              Enter your details to continue planning your Rwanda trip.
            </p>

            <form
              onSubmit={handleLogin}
              className="mt-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="login-name"
                  className="mb-2 block text-sm font-medium"
                >
                  Your name
                </label>

                <input
                  id="login-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-[#E9E4DC] bg-transparent px-4 py-3 outline-none transition focus:border-[#B85C46] focus:ring-2 focus:ring-[#B85C46]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email address
                </label>

                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-[#E9E4DC] bg-transparent px-4 py-3 outline-none transition focus:border-[#B85C46] focus:ring-2 focus:ring-[#B85C46]/20"
                />
              </div>

              {loginError && (
                <p
                  role="alert"
                  className="text-sm text-red-500"
                >
                  {loginError}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeLogin}
                  className="flex-1 rounded-full border border-current/20 px-4 py-3 text-sm font-semibold transition hover:bg-black/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-full bg-[#B85C46] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#984833]"
                >
                  Continue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
