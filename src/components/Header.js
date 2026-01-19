"use client";

import { useState } from "react";
import { FiMenu, FiX, FiShoppingCart, FiUser } from "react-icons/fi";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* Logo */}
            <div className="flex items-center">
              <span className="text-2xl font-extrabold text-indigo-600 tracking-tight">
                Deepu <span className="text-gray-800">MartHub</span>
              </span>
            </div>

            {/* Desktop Search Bar */}
            <div className="hidden md:flex flex-1 px-6">
              <input
                type="text"
                placeholder="Search products…"
                className="w-full border rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Desktop Icons */}
            <div className="hidden md:flex items-center space-x-6">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600">
                <FiUser size={22} />
                <span className="font-medium">Login</span>
              </button>

              <button className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600">
                <FiShoppingCart size={22} />
                <span className="font-medium">Cart</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-800"
              onClick={() => setOpen(true)}
            >
              <FiMenu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="fixed top-0 left-0 h-full w-72 bg-white shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-indigo-600">
              Deepu MartHub
            </h2>
            <FiX
              size={28}
              className="text-gray-800 cursor-pointer"
              onClick={() => setOpen(false)}
            />
          </div>

          {/* Mobile Menu Items */}
          <nav className="space-y-4">
            <button className="w-full text-left font-medium text-gray-700 hover:text-indigo-600">
              Login
            </button>
            <button className="w-full text-left font-medium text-gray-700 hover:text-indigo-600">
              Cart
            </button>
            <button className="w-full text-left font-medium text-gray-700 hover:text-indigo-600">
              Orders
            </button>
            <button className="w-full text-left font-medium text-gray-700 hover:text-indigo-600">
              Categories
            </button>
          </nav>
        </div>
      </div>
    </>
  );
}
