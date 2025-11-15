"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Eye, EyeOff } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <Link href="/" className="text-2xl font-bold tracking-wide">
            CCTV SHOP
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-lg">
            <li>
              <Link href="/" className="hover:text-gray-300 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-gray-300 transition">
                Products
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gray-300 transition">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-300 transition">
                Contact
              </Link>
            </li>
            <button
              onClick={() => setShowLogin(true)}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-full font-semibold transition"
            >
              Login
            </button>
          </ul>

          {/* Mobile Toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden">
            {open ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu Fullscreen */}
        <div
          className={`fixed top-0 left-0 h-screen w-full bg-gray-900 flex flex-col justify-center items-center gap-10 text-2xl font-semibold transition-transform duration-500 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-gray-300"
          >
            <X size={34} />
          </button>

          <Link href="/" onClick={() => setOpen(false)} className="hover:text-gray-400">
            Home
          </Link>

          <Link href="/products" onClick={() => setOpen(false)} className="hover:text-gray-400">
            Products
          </Link>

          <Link href="/services" onClick={() => setOpen(false)} className="hover:text-gray-400">
            Services
          </Link>

          <Link href="/contact" onClick={() => setOpen(false)} className="hover:text-gray-400">
            Contact
          </Link>

          <button
            onClick={() => {
              setOpen(false);
              setShowLogin(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full"
          >
            Login
          </button>
        </div>
      </nav>

      {/* ---------------- LOGIN POPUP ---------------- */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-gray-800 text-white w-[90%] max-w-md p-8 rounded-2xl relative shadow-2xl">
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <X size={28} />
            </button>

            <h2 className="text-3xl font-semibold mb-6 text-center">Login</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Login successful (demo)");
                setShowLogin(false);
              }}
              className="space-y-5"
            >
              <div>
                <label className="block mb-1 text-gray-400">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-700 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-400">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full bg-gray-700 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold">
                Login
              </button>
            </form>

            <p className="text-center text-gray-400 mt-4 text-sm">
              Don’t have an account?{" "}
              <span
                className="text-blue-400 hover:underline cursor-pointer"
                onClick={() => {
                  setShowLogin(false);
                  setShowSignup(true);
                }}
              >
                Sign up
              </span>
            </p>
          </div>
        </div>
      )}

      {/* ---------------- SIGNUP POPUP ---------------- */}
      {showSignup && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-gray-800 text-white w-[90%] max-w-md p-8 rounded-2xl relative shadow-2xl">
            <button
              onClick={() => setShowSignup(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <X size={28} />
            </button>

            <h2 className="text-3xl font-semibold mb-6 text-center">Sign Up</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Account Created (demo)");
                setShowSignup(false);
              }}
              className="space-y-5"
            >
              <div>
                <label className="block mb-1 text-gray-400">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-gray-700 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-400">Email</label>
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full bg-gray-700 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-400">Password</label>
                <div className="relative">
                  <input
                    type={showSignupPassword ? "text" : "password"}
                    placeholder="Create password"
                    className="w-full bg-gray-700 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-white"
                  >
                    {showSignupPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold">
                Sign Up
              </button>
            </form>

            <p className="text-center text-gray-400 mt-4 text-sm">
              Already have an account?{" "}
              <span
                className="text-blue-400 hover:underline cursor-pointer"
                onClick={() => {
                  setShowSignup(false);
                  setShowLogin(true);
                }}
              >
                Login
              </span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
