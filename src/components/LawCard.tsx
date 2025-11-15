import { motion } from 'framer-motion';
import { BookOpen, ChevronRight } from 'lucide-react';

interface LawCardProps {
  title: string;
  description: string;
  sections: number;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export function LawCard({ title, description, sections, icon, onClick }: LawCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
          {icon || <BookOpen className="w-6 h-6 text-green-600" />}
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400" />
      </div>

      <h3 className="font-semibold text-gray-900 text-lg mt-4">{title}</h3>
      <p className="text-gray-600 text-sm mt-2 line-clamp-2">{description}</p>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-600">{sections} sections</span>
        <span className="text-sm font-medium text-green-600">View Details</span>
      </div>
    </motion.div>
  );
}
