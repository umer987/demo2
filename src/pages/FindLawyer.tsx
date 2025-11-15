import { motion } from 'framer-motion';
import { Search, Filter, MapPin } from 'lucide-react';
import { LawyerCard } from '../components/LawyerCard';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export function FindLawyer() {
  const lawyers = [
    {
      name: 'Ahmed Khan',
      specialty: 'Criminal Law',
      location: 'Lahore',
      experience: 12,
      rating: 4.9,
      reviews: 156,
      fee: 'Rs. 5,000',
    },
    {
      name: 'Fatima Ali',
      specialty: 'Corporate Law',
      location: 'Karachi',
      experience: 8,
      rating: 4.8,
      reviews: 98,
      fee: 'Rs. 7,000',
    },
    {
      name: 'Hassan Raza',
      specialty: 'Family Law',
      location: 'Islamabad',
      experience: 15,
      rating: 5.0,
      reviews: 203,
      fee: 'Rs. 6,000',
    },
  ];

  const categories = ['All', 'Criminal', 'Corporate', 'Family', 'Property', 'Cyber'];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Find a Lawyer</h1>
          <p className="text-gray-600 mb-8">
            Connect with verified legal professionals across Pakistan
          </p>

          <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by name or specialty..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-green-600 focus:ring-2 focus:ring-green-600 focus:ring-opacity-20 outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center px-4 py-3 rounded-xl border border-gray-200 hover:border-green-600 transition-colors">
                  <MapPin className="w-5 h-5 mr-2 text-gray-600" />
                  <span>Location</span>
                </button>
                <button className="flex items-center px-4 py-3 rounded-xl border border-gray-200 hover:border-green-600 transition-colors">
                  <Filter className="w-5 h-5 mr-2 text-gray-600" />
                  <span>Filters</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === 'All'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-green-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            {lawyers.map((lawyer, index) => (
              <motion.div
                key={lawyer.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <LawyerCard {...lawyer} />
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button variant="outline">Load More Lawyers</Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
