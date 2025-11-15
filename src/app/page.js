"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-gray-900 min-h-screen text-white">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 pt-28 pb-16">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Your <span className="text-blue-500">Security</span> Our Priority
          </h2>
          <p className="text-lg text-gray-300">
            We provide professional CCTV installation services for homes,
            offices, and businesses — ensuring complete protection and peace of mind.
          </p>
          <a
            href="#"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition"
          >
            Book Installation
          </a>
        </div>
        <div className="md:w-1/3 mt-10 md:mt-0">
          <img
            src="https://bokysee.com/wp-content/uploads/2024/03/3.25-news-1500.1000-1-1024x68"
            alt="CCTV Installation"
            className="rounded-2xl shadow-2xl w-full"
          />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Home CCTV Installation",
                desc: "Protect your home with HD cameras and mobile surveillance access.",
                img: "https://media.istockphoto.com/id/1395165407/photo/technician-fixing-angle-or-view-of-cctv-camera-by-while-customer-checking-in-digital-tablet.jpg?s=612x612&w=0&k=20&c=QhvG8JwYVsMNH43D1_HrjUN2cL1yuMLtw0icBR2KzNU=",
              },
              {
                title: "Office Security Setup",
                desc: "Keep your workspace secure with advanced access control systems.",
                img: "https://www.shutterstock.com/shutterstock/videos/3510927063/thumb/1.jpg?ip=x480",
              },
              {
                title: "Maintenance & Support",
                desc: "Regular maintenance and upgrades for uninterrupted protection.",
                img: "https://cctvmaintenance.com.sg/wp-content/uploads/2025/02/home-security-camera-maintenance-1024x585.jpg",
              },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="h-56 w-full object-cover opacity-90 hover:opacity-100 transition"
                />
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-2 text-white">
                    {service.title}
                  </h4>
                  <p className="text-gray-400">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
