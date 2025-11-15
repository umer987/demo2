import { motion } from 'framer-motion';
import { Star, MapPin, Briefcase } from 'lucide-react';
import { Button } from './Button';

interface LawyerCardProps {
  name: string;
  specialty: string;
  location: string;
  experience: number;
  rating: number;
  reviews: number;
  fee: string;
  image?: string;
}

export function LawyerCard({
  name,
  specialty,
  location,
  experience,
  rating,
  reviews,
  fee,
  image,
}: LawyerCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0 overflow-hidden">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-green-600">
              {name.charAt(0)}
            </div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg">{name}</h3>
          <p className="text-green-600 text-sm font-medium mt-1">{specialty}</p>

          <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {location}
            </div>
            <div className="flex items-center">
              <Briefcase className="w-4 h-4 mr-1" />
              {experience} years
            </div>
          </div>

          <div className="flex items-center mt-3">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-green-600 text-green-600 mr-1" />
              <span className="font-semibold text-gray-900">{rating}</span>
              <span className="text-gray-600 text-sm ml-1">({reviews} reviews)</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div>
              <span className="text-2xl font-bold text-gray-900">{fee}</span>
              <span className="text-gray-600 text-sm ml-1">/consultation</span>
            </div>
            <Button size="sm">Book Now</Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
