import React from "react";
import { Briefcase } from "lucide-react";

// Path to your designer image
import designerImagePath from "../assets/tailor.png";

// Data for the statistics (Designer Stats)
interface StatProps {
  value: string;
  label: string;
}

const statsData: StatProps[] = [
  { value: "500+", label: "Happy Clients" },
  { value: "25", label: "Fashion Awards" },
  { value: "100%", label: "Bespoke Design" },
];

const StatBlock: React.FC<StatProps> = ({ value, label }) => (
  <div className="text-center md:text-left">
    <h3 className="text-3xl font-bold text-orange-600 mb-1">{value}</h3>
    <p className="text-sm text-gray-600">{label}</p>
  </div>
);

const MeetMonsuroh: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid Container: Stacked on mobile, side-by-side on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Image and Experience Badge */}
          <div className="relative mx-auto lg:mx-0 max-w-lg">
            <div className="w-full h-[450px] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={designerImagePath}
                alt="Monsuroh, Fashion Designer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Experience Badge (Absolute Positioning) */}
            <div className="absolute bottom-5 right-5 bg-orange-600 text-white p-4 rounded-xl shadow-xl text-center min-w-[120px]">
              <p className="text-3xl font-bold leading-none">5+</p>
              <p className="text-xs font-medium mt-1">Years Experience</p>
            </div>
          </div>

          {/* Right Column: Text Content and Stats */}
          <div className="lg:pl-8">
            {/* Title */}
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6">
              Meet <span className="text-orange-600">Monsuroh</span>
            </h2>

            {/* Paragraph 1 */}
            <p className="text-gray-700 mb-4 leading-relaxed">
              With over 5 years of experience in haute couture, Monsuroh has
              established herself as one of the most sought-after fashion
              designers in the industry. Trained in **Paris and Milan**, she
              brings European elegance to contemporary design.
            </p>

            {/* Paragraph 2 */}
            <p className="text-gray-700 mb-6 leading-relaxed">
              Her work has been featured in Vogue, Harper's Bazaar, and Elle,
              and she has dressed celebrities for red carpet events, fashion
              weeks, and exclusive galas around the world.
            </p>

            {/* Paragraph 3 */}
            <p className="text-gray-700 mb-10 leading-relaxed">
              At Monsuroh Excel Stiches, every piece is a work of art, combining
              traditional craftsmanship with innovative design to create
              garments that are both timeless and contemporary.
            </p>

            {/* Statistics Row (Responsive Grid) */}
            <div className="grid grid-cols-3 gap-8 mb-10">
              {statsData.map((stat, index) => (
                <StatBlock key={index} {...stat} />
              ))}
            </div>

            {/* Call to Action Button */}
            <button className="flex items-center justify-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-xl hover:scale-[1.02] cursor-pointer w-full sm:w-auto">
              <Briefcase className="w-5 h-5" />
              <span>Schedule Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetMonsuroh;
