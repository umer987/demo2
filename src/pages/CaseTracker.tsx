import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, AlertCircle, Upload } from 'lucide-react';
import { Button } from '../components/Button';

export function CaseTracker() {
  const stages = [
    { name: 'Filed', status: 'completed', date: 'Jan 15, 2025' },
    { name: 'Processing', status: 'completed', date: 'Jan 20, 2025' },
    { name: 'Hearing', status: 'in-progress', date: 'Feb 10, 2025' },
    { name: 'Resolved', status: 'pending', date: 'TBD' },
  ];

  const documents = [
    { name: 'Initial Application', date: 'Jan 15, 2025', size: '245 KB' },
    { name: 'Evidence Documents', date: 'Jan 18, 2025', size: '1.2 MB' },
    { name: 'Hearing Notice', date: 'Feb 5, 2025', size: '156 KB' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Case Tracker</h1>
          <p className="text-gray-600 mb-8">Monitor your case progress in real-time</p>

          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Case #2025-LAH-001234
              </h2>
              <p className="text-gray-600">Property Dispute - Lahore High Court</p>
            </div>

            <div className="relative">
              <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-200" />

              {stages.map((stage, index) => (
                <motion.div
                  key={stage.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex items-start mb-8 last:mb-0"
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                      stage.status === 'completed'
                        ? 'bg-green-600'
                        : stage.status === 'in-progress'
                        ? 'bg-green-600'
                        : 'bg-gray-200'
                    }`}
                  >
                    {stage.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : stage.status === 'in-progress' ? (
                      <Clock className="w-6 h-6 text-white" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-gray-400" />
                    )}
                  </div>

                  <div className="ml-6 flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg">{stage.name}</h3>
                    <p className="text-gray-600 text-sm mt-1">{stage.date}</p>
                    {stage.status === 'in-progress' && (
                      <div className="mt-2 px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full inline-block">
                        In Progress
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Documents</h2>
              <Button size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
            </div>

            <div className="space-y-3">
              {documents.map((doc, index) => (
                <motion.div
                  key={doc.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-green-600 transition-colors"
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center mr-3">
                      <FileText className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{doc.name}</p>
                      <p className="text-sm text-gray-600">
                        {doc.date} • {doc.size}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
            <h3 className="font-semibold text-gray-900 mb-2">Next Hearing</h3>
            <p className="text-gray-700">February 10, 2025 at 10:00 AM</p>
            <p className="text-sm text-gray-600 mt-1">
              Lahore High Court, Room 305
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
