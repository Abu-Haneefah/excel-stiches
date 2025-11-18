import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import logoImage from "../../../../images/excel-logo.jpg";

// Data for navigation links
const servicesLinks = [
  "Bespoke Couture",
  "Personal Styling",
  "Bridal Collection",
  "Ready-to-Wear",
  "Alterations",
];

const companyLinks = [
  "About Monsuroh",
  "Portfolio",
  "Press",
  "Awards",
  "Contact",
];

const Footer: React.FC = () => {
  return (
    // Main container with dark background (adjust bg-slate-900 if you need a darker shade like #182333)
    <footer className="bg-[#182333] text-gray-300">
      {/* Top Footer Section: 4-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-b border-gray-700/50">
        {/* Responsive Grid: Stacks on mobile, 2 columns on tablet, 4 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Logo and Brand Info */}
          <div>
            {/* Logo Placeholder (Replace with your actual logo image/component) */}
            <div className="flex items-center space-x-2 mb-4">
              {/* Using a simple Lucide icon + text as a placeholder logo */}
              <span className="p-2 rounded-lg">
                <span className="text-white font-extrabold text-xl font-serif">
                  <img src={logoImage} alt="Logo" className="w-8 h-8" />
                </span>
              </span>
              <span className="text-2xl font-bold text-white">
                Monsuroh Excel Stiches
              </span>
            </div>

            <p className="text-sm leading-relaxed mb-4">
              Couture elegance redefined. Creating bespoke fashion for the
              discerning individual since 2008.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-3">
              <a
                href="#"
                aria-label="Instagram"
                className="w-8 h-8 flex items-center justify-center bg-slate-700/70 hover:bg-orange-600 rounded-full transition duration-300"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-8 h-8 flex items-center justify-center bg-slate-700/70 hover:bg-orange-600 rounded-full transition duration-300"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-8 h-8 flex items-center justify-center bg-slate-700/70 hover:bg-orange-600 rounded-full transition duration-300"
              >
                <Twitter className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Column 2: Services Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {servicesLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm hover:text-orange-500 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-sm hover:text-orange-500 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Studio Info (Contact) */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Studio Info</h4>
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                <p className="text-sm">
                  456 Fashion Avenue <br />
                  Design District, City 54321
                </p>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <p className="text-sm">(555) 987-ARIA</p>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <p className="text-sm">hello@ariafashionstudio.com</p>
              </div>

              {/* Hours */}
              <div className="pt-2">
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                  <p className="text-sm">Mon-Fri: 10AM - 7PM</p>
                </div>
                <div className="flex items-center space-x-3 ml-7">
                  <p className="text-sm">Sat: 10AM - 5PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar (Copyright & Legal) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p className="order-2 md:order-1 mt-4 md:mt-0">
          © {new Date().getFullYear()} Monsuroh Excel Stiches. All rights
          reserved. | Web Design
        </p>
        <div className="flex space-x-4 order-1 md:order-2">
          <a href="#" className="hover:text-gray-300">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-300">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
