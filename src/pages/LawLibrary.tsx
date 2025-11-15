import { motion } from 'framer-motion';
import { Search, Scale, Shield, Globe, Smartphone, FileText, Gavel } from 'lucide-react';
import { LawCard } from '../components/LawCard';

export function LawLibrary() {
  const lawCategories = [
    {
      title: 'Pakistan Penal Code (PPC)',
      description: 'Criminal offenses and their punishments as per Pakistan law',
      sections: 511,
      icon: <Gavel className="w-6 h-6 text-green-600" />,
    },
    {
      title: 'Criminal Procedure Code (CrPC)',
      description: 'Procedures for administration of criminal justice',
      sections: 565,
      icon: <Scale className="w-6 h-6 text-green-600" />,
    },
    {
      title: 'Constitution of Pakistan',
      description: 'Fundamental rights and governance structure',
      sections: 280,
      icon: <Shield className="w-6 h-6 text-green-600" />,
    },
    {
      title: 'Cyber Crime Law',
      description: 'Prevention of Electronic Crimes Act 2016',
      sections: 52,
      icon: <Smartphone className="w-6 h-6 text-green-600" />,
    },
    {
      title: 'Companies Act',
      description: 'Corporate law and business regulations',
      sections: 524,
      icon: <FileText className="w-6 h-6 text-green-600" />,
    },
    {
      title: 'Contract Act',
      description: 'Laws governing contracts and agreements',
      sections: 238,
      icon: <Globe className="w-6 h-6 text-green-600" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Pakistan Law Library</h1>
          <p className="text-gray-600 mb-8">
            Comprehensive access to Pakistan's legal framework
          </p>

          <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search laws, sections, or keywords..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-green-600 focus:ring-2 focus:ring-green-600 focus:ring-opacity-20 outline-none text-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lawCategories.map((law, index) => (
              <motion.div
                key={law.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <LawCard {...law} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
