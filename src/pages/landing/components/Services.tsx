import React from "react";
import {
  Sparkles,
  Scissors,
  Heart,
  Shirt,
  User,
  Diamond,
  ShoppingBag,
} from "lucide-react";
import bestspoke from "../assets/bestspoke.png";
import personalStyling from "../assets/personal_styling.png";
import bridalCollection from "../assets/bridal_collection.png";
import readyToWear from "../assets/Ready_to_wear.png";

// Define the structure for a service card
interface ServiceCardProps {
  imagePath: string;
  priceTag: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

// Data for the Service Cards
const servicesData: ServiceCardProps[] = [
  {
    imagePath: bestspoke,
    priceTag: "From $2,500",
    icon: <Shirt className="w-6 h-6 text-white" />,
    title: "Bespoke Couture",
    description:
      "One-of-a-kind garments crafted exclusively for you. From concept to creation, every detail is meticulously designed.",
  },
  {
    imagePath: personalStyling,
    priceTag: "From $350",
    icon: <User className="w-6 h-6 text-white" />,
    title: "Personal Styling",
    description:
      "Complete wardrobe consultation and styling services. Discover your unique style with expert guidance.",
  },
  {
    imagePath: bridalCollection,
    priceTag: "From $1,800",
    icon: <Diamond className="w-6 h-6 text-white" />,
    title: "Bridal Collection",
    description:
      "Exquisite wedding gowns and bridal party attire. Make your special day unforgettable with custom designs.",
  },
  {
    imagePath: readyToWear,
    priceTag: "From $400",
    icon: <ShoppingBag className="w-6 h-6 text-white" />,
    title: "Ready-to-Wear",
    description:
      "Curated collection of designer pieces available for immediate purchase. Luxury fashion made accessible.",
  },
];

// Reusable Service Card Component
const ServiceCard: React.FC<ServiceCardProps> = ({
  imagePath,
  priceTag,
  icon,
  title,
  description,
}) => (
  <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
    {/* Image Container */}
    <div className="relative h-48 sm:h-56">
      <img src={imagePath} alt={title} className="w-full h-full object-cover" />
      {/* Price Tag Badge */}
      <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold py-1 px-3 rounded-full shadow-md">
        {priceTag}
      </div>
    </div>

    {/* Content */}
    <div className="p-5">
      {/* Icon Badge */}
      <div className="w-10 h-10 flex items-center justify-center bg-orange-600 rounded-lg mb-3">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>

      <a
        href="#"
        className="text-orange-600 hover:text-orange-700 text-sm font-semibold flex items-center transition-colors"
      >
        Learn More →
      </a>
    </div>
  </div>
);

// Feature Badge Component
interface FeatureBadgeProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureBadge: React.FC<FeatureBadgeProps> = ({
  icon,
  title,
  description,
}) => (
  <div className="text-center p-4">
    <div className="w-12 h-12 flex items-center justify-center border-2 border-orange-200 rounded-xl mx-auto mb-3">
      {icon}
    </div>
    <h4 className="text-md font-semibold text-gray-800 mb-1">{title}</h4>
    <p className="text-xs text-gray-500">{description}</p>
  </div>
);

const ServicesSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Our <span className="text-orange-600">Services</span>
          </h2>
          <p className="mt-3 text-md text-gray-500 max-w-2xl mx-auto">
            From bespoke couture to personal styling, we offer comprehensive
            fashion services tailored to your unique style and vision.
          </p>
        </div>

        {/* Services Grid (Responsive) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        {/* Feature Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t pt-8 border-gray-100">
          <FeatureBadge
            icon={<Sparkles className="w-6 h-6 text-orange-600" />}
            title="Award-Winning Design"
            description="Recognized internationally for excellence in fashion."
          />
          <FeatureBadge
            icon={<Scissors className="w-6 h-6 text-orange-600" />}
            title="Expert Craftsmanship"
            description="15+ years of experience in haute couture."
          />
          <FeatureBadge
            icon={<Heart className="w-6 h-6 text-orange-600" />}
            title="Personalized Service"
            description="Every piece is crafted with individual attention."
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
