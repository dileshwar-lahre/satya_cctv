"use client";

const services = [
  {
    id: 1,
    title: "CCTV Installation",
    desc: "Professional installation for homes, offices, and shops. We provide complete setup with DVR/NVR configuration.",
    icon: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
  },
  {
    id: 2,
    title: "Maintenance & Repair",
    desc: "Regular maintenance and quick repair service for all CCTV brands — ensuring 24x7 uptime.",
    icon: "https://cdn-icons-png.flaticon.com/512/992/992700.png",
  },
  {
    id: 3,
    title: "Networking & Cabling",
    desc: "High-quality LAN, fiber and CCTV cabling with perfect network setup for smooth camera streaming.",
    icon: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
  },
  {
    id: 4,
    title: "Video Door Phone Setup",
    desc: "Get secure access control with modern video door phone installation at homes or apartments.",
    icon: "https://cdn-icons-png.flaticon.com/512/3050/3050147.png",
  },
  {
    id: 5,
    title: "AMC (Annual Maintenance Contract)",
    desc: "Affordable AMC plans for regular inspection, cleaning, and troubleshooting of CCTV systems.",
    icon: "https://cdn-icons-png.flaticon.com/512/724/724979.png",
  },
  {
    id: 6,
    title: "Smart Home Security",
    desc: "Setup smart cameras, alarms, and sensors integrated with mobile app control and alerts.",
    icon: "https://cdn-icons-png.flaticon.com/512/3076/3076054.png",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-6 sm:px-12 mt-10">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10">
        Our Services
      </h1>

      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
        We provide complete security solutions for homes, offices, and
        businesses. Our trained technicians ensure smooth installation and
        reliable service.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-gray-800 rounded-2xl shadow hover:shadow-blue-600/40 transition duration-300 p-6 flex flex-col items-center text-center"
          >
            <img
              src={service.icon}
              alt={service.title}
              className="h-16 w-16 mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
            <p className="text-gray-300 text-sm">{service.desc}</p>
            <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm">
              Enquiry
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
