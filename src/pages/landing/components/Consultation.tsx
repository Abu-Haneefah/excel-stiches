import React from "react";
import { Mail, Phone, MapPin, Clock, Calendar, Briefcase } from "lucide-react";
// Assuming this path is correct for your WhatsApp image
import whatsappIcon from "../assets/whatsapp.png";

// Defining the interface for props outside
interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}

// Defining the InputField component outside of the main functional component
const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  type = "text",
  placeholder,
}) => (
  <div className="mb-4">
    <label
      htmlFor={name}
      className="block text-sm font-medium text-gray-700 mb-1"
    >
      {label}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      placeholder={placeholder}
      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition duration-150"
    />
  </div>
);

const ConsultationSection: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Consultation Request Submitted");
    // Add your form submission logic here
  };

  // Data for Studio Information
  const studioInfo = [
    {
      icon: <MapPin className="w-5 h-5 text-white" />,
      label: "Studio Address",
      detail: "Ojelade Street, Bariga, Lagos, Nigeria",
    },
    {
      icon: <Phone className="w-5 h-5 text-white" />,
      label: "Phone",
      detail: "+234 901 458 8454",
    },
    {
      icon: <Mail className="w-5 h-5 text-white" />,
      label: "Email",
      detail: "monsuroh2000@gmail.com",
    },
    {
      icon: <Clock className="w-5 h-5 text-white" />,
      label: "Studio Hours",
      detail: "Mon-Fri: 10:00 AM - 6:00 PM",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-yellow-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Book Your <span className="text-orange-600">Consultation</span>
          </h2>
          <p className="mt-3 text-md text-gray-500 max-w-2xl mx-auto">
            Ready to create something extraordinary? Contact us to schedule your
            private consultation and begin your bespoke fashion journey.
          </p>
        </div>

        {/* Main Content Grid: Information and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Studio Information */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6">
              Studio Information
            </h3>

            <div className="space-y-6 mb-8">
              {studioInfo.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-8 h-8 flex items-center justify-center bg-orange-600 rounded-lg shrink-0 mt-1 mr-4">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {item.label}
                    </p>
                    <p className="text-md font-semibold text-gray-900">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social/Contact Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <a
                href="https://wa.me/2349014588454"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full transition duration-300 shadow-md cursor-pointer w-full sm:w-auto"
              >
                <img src={whatsappIcon} alt="WhatsApp" className="w-5 h-5" />
                <span>Whatsapp</span>
              </a>
              <a
                href="#consultation-form"
                className="flex items-center justify-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-full transition duration-300 shadow-md cursor-pointer w-full sm:w-auto"
              >
                <Calendar className="w-5 h-5" />
                <span>Visit Website</span>
              </a>
            </div>
          </div>

          {/* Right Column: Consultation Request Form */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-xl border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-6">
              Consultation Request
            </h3>

            <form onSubmit={handleSubmit}>
              {/* NOW USING STATICALLY DECLARED INPUTFIELD */}
              <InputField label="Full name" name="fullName" />
              <InputField label="Email address" name="email" type="email" />
              <InputField label="Phone Number" name="phoneNumber" type="tel" />

              {/* Service Interest Select */}
              <div className="mb-4">
                <label
                  htmlFor="serviceInterest"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Service Interest
                </label>
                <select
                  id="serviceInterest"
                  name="serviceInterest"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition duration-150 bg-white"
                >
                  <option value="">Select a service...</option>
                  <option value="bespoke">Bespoke Couture</option>
                  <option value="styling">Personal Styling</option>
                  <option value="bridal">Bridal Collection</option>
                  <option value="ready">Ready-to-Wear</option>
                </select>
              </div>

              {/* Message Textarea */}
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Write about your needs, schedule, or any specific requirements..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition duration-150 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-xl hover:scale-[1.01] cursor-pointer"
              >
                <Briefcase className="w-5 h-5" />
                <span>Request Consultation</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;
