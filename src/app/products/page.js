"use client";

import { useState } from "react";

const products = [
  // 🟢 Cameras
  {
    id: 1,
    name: "Hikvision 2MP Dome Camera",
    price: "₹1,799",
    desc: "High-quality dome CCTV camera with night vision.",
    img: "https://m.media-amazon.com/images/I/61aLZgrX4OL._AC_SL1500_.jpg",
    category: "Cameras",
  },
  {
    id: 2,
    name: "Hikvision Bullet Camera 5MP",
    price: "₹2,499",
    desc: "Outdoor metal body bullet camera with 30m IR range.",
    img: "https://m.media-amazon.com/images/I/61xTEA3v2aL._AC_SL1500_.jpg",
    category: "Cameras",
  },

  // 🟣 DVR/NVR
  {
    id: 3,
    name: "CP Plus 4 Channel DVR",
    price: "₹3,499",
    desc: "Full HD DVR with motion detection and remote viewing.",
    img: "https://m.media-amazon.com/images/I/61iKzqAtQDL._AC_SL1500_.jpg",
    category: "DVR/NVR",
  },
  {
    id: 4,
    name: "8 Channel NVR",
    price: "₹4,999",
    desc: "Supports IP cameras with 4K resolution and cloud backup.",
    img: "https://m.media-amazon.com/images/I/71xKe49zECL._AC_SL1500_.jpg",
    category: "DVR/NVR",
  },

  // 🟠 Wires & Power
  {
    id: 5,
    name: "3+1 CCTV Copper Wire Roll (90m)",
    price: "₹1,299",
    desc: "Pure copper wire for long distance CCTV setup.",
    img: "https://m.media-amazon.com/images/I/71f4LZKxE6L._AC_SL1500_.jpg",
    category: "Wires & Power",
  },
  {
    id: 6,
    name: "SMPS Power Supply 12V 10A",
    price: "₹699",
    desc: "Heavy-duty SMPS for up to 8 cameras.",
    img: "https://m.media-amazon.com/images/I/61e5RXYz1yL._AC_SL1500_.jpg",
    category: "Wires & Power",
  },

  // 🔵 Accessories
  {
    id: 7,
    name: "CCTV BNC Connector Set (Pack of 10)",
    price: "₹299",
    desc: "Durable BNC connectors for video transmission.",
    img: "https://m.media-amazon.com/images/I/61oHukCtQZL._AC_SL1500_.jpg",
    category: "Accessories",
  },
  {
    id: 8,
    name: "1TB Surveillance Hard Drive",
    price: "₹3,999",
    desc: "SkyHawk HDD optimized for 24x7 CCTV recording.",
    img: "https://m.media-amazon.com/images/I/61krzjHq3LL._AC_SL1500_.jpg",
    category: "Accessories",
  },

  // 🟡 Complete Kits
  {
    id: 9,
    name: "CCTV Complete Kit (4 Cameras + DVR)",
    price: "₹9,999",
    desc: "Perfect combo for homes & shops, plug & play setup.",
    img: "https://m.media-amazon.com/images/I/71kU4FDCpiL._AC_SL1500_.jpg",
    category: "Complete Kits",
  },
];

const categories = [
  "All",
  "Cameras",
  "DVR/NVR",
  "Wires & Power",
  "Accessories",
  "Complete Kits",
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      (selectedCategory === "All" || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4 sm:px-8 mt-10 text-white">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8">
        CCTV Products & Accessories
      </h1>

      {/* 🔍 Search & Category Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/2 border border-gray-600 bg-gray-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
        />

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 hover:bg-gray-600 text-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 🧱 Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-gray-800 rounded-2xl shadow hover:shadow-blue-700/50 transition duration-300 overflow-hidden"
          >
            <img
              src={product.img}
              alt={product.name}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-white">
                {product.name}
              </h2>
              <p className="text-sm text-gray-300 mt-1">{product.desc}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-blue-400 font-bold">{product.price}</span>
                <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700">
                  Enquiry
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 mt-10">
          No products found for “{search}”
        </p>
      )}
    </div>
  );
}
