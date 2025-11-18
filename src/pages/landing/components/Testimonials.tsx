import React from "react";
import { Star } from "lucide-react";
import customerOne from "../assets/customer.png";
import customerTwo from "../assets/customer2.png";
import customerThree from "../assets/customer3.png";

// Define the structure for a testimonial
interface TestimonialProps {
  quote: string;
  name: string;
  title: string;
  avatarPath: string;
}

// Reusable Star Rating Component
const StarRating: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex space-x-0.5 text-yellow-500 mb-4">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 fill-current ${
          i < count ? "text-yellow-500" : "text-gray-300"
        }`}
      />
    ))}
  </div>
);

// Data for the Testimonial Cards
const testimonialsData: TestimonialProps[] = [
  {
    quote:
      "Monsuroh created the most stunning dress for our company gala. The attention to detail and ability to make me feel absolutely confident. I've never received so many compliments!",
    name: "Aisha Abdullah",
    title: "CEO, Tech Startup",
    avatarPath: customerOne,
  },
  {
    quote:
      "My wedding dress was beyond my wildest dreams. Monsuroh understanding vision perfectly and created something even more beautiful than I imagined. It was truly magical.",
    name: "Masturoh Bello",
    title: "Private Client",
    avatarPath: customerTwo,
  },
  {
    quote:
      "Working with Monsuroh has been transformational. Her styling expertise and vision have elevated my entire wardrobe. She truly understands fashion at the highest level.",
    name: "Zainab Yusuf",
    title: "Creative Director",
    avatarPath: customerThree,
  },
];

// Reusable Testimonial Card Component
const TestimonialCard: React.FC<TestimonialProps> = ({
  quote,
  name,
  title,
  avatarPath,
}) => (
  <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 transition-shadow duration-300 hover:shadow-xl flex flex-col justify-between">
    {/* Quote and Rating */}
    <div>
      <StarRating count={5} />
      <p className="text-gray-700 leading-relaxed italic mb-6">"{quote}"</p>
    </div>

    {/* Author Info */}
    <div className="flex items-center mt-auto">
      <img
        src={avatarPath}
        alt={name}
        className="w-15 h-15 rounded-full object-cover mr-4"
      />
      <div>
        <h4 className="font-semibold text-gray-900">{name}</h4>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection: React.FC = () => {
  return (
    // Light beige background color
    <section className="py-16 md:py-24 bg-yellow-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Client <span className="text-orange-600">Stories</span>
          </h2>
          <p className="mt-3 text-md text-gray-500 max-w-xl mx-auto">
            Discover what our discerning clients have to say about their
            experience with Aria Fashion Studio.
          </p>
        </div>

        {/* Testimonials Grid (Responsive) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>

        {/* Overall Rating Badge */}
        <div className="flex justify-center">
          <div className="bg-white p-4 rounded-full shadow-lg border border-yellow-300 flex items-center space-x-2">
            <StarRating count={5} />
            <span className="text-md font-bold text-gray-800">5.0/5</span>
            <span className="text-sm text-gray-500">Based on 300+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
