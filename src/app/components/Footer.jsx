import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">CCTV SHOP</h2>
          <p className="text-gray-400">
            Your trusted partner for CCTV cameras, DVRs, cables & installation
            services across Chhattisgarh.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link href="/products" className="hover:text-blue-400 transition">Products</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition">Services</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Phone className="text-blue-400" size={20} />
              <span>+91 9644300033</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-blue-400" size={20} />
              <span>sksentbsp@gmail.com</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="text-blue-400" size={20} />
              <span>Bilaspur, Chhattisgarh</span>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-blue-400 transition"><Facebook size={24} /></a>
            <a href="#" className="hover:text-pink-400 transition"><Instagram size={24} /></a>
            <a href="#" className="hover:text-blue-500 transition"><Linkedin size={24} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-gray-500 text-sm mt-8">
        © {new Date().getFullYear()} CCTV SHOP — All Rights Reserved.
      </div>
    </footer>
  );
}
