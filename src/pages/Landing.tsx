import { motion } from 'framer-motion';
import { MessageSquare, Users, BookOpen, ArrowRight, Mic, Keyboard } from 'lucide-react';
import { Button } from '../components/Button';
import { VoiceButton } from '../components/VoiceButton';

export function Landing() {
  const features = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'AI Legal Chatbot',
      description: 'Get instant answers to your legal questions using voice or text',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Find a Lawyer',
      description: 'Connect with verified legal professionals in your area',
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Law Library',
      description: 'Access comprehensive Pakistan legal documentation',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-32 pb-20 text-center"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-green-600 flex items-center justify-center">
                  <Mic className="w-8 h-8 text-green-600" />
                </div>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full border-2 border-green-200"
              />
            </div>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Your Voice. Your Rights.
            <br />
            <span className="text-green-600">Answered.</span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Access legal assistance through AI-powered voice and text interactions.
            Get instant answers, find lawyers, and explore Pakistan's legal framework.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="flex items-center">
              <Mic className="w-5 h-5 mr-2" />
              Speak Now
            </Button>
            <Button size="lg" variant="outline" className="flex items-center">
              <Keyboard className="w-5 h-5 mr-2" />
              Type Your Question
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-green-50 to-white rounded-3xl p-12 border border-gray-100"
          >
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex-1 text-left mb-8 md:mb-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Legal Assistance Through AI
                </h3>
                <p className="text-gray-600">
                  Powered by advanced AI technology, our platform provides accurate
                  legal information and connects you with professional lawyers.
                </p>
              </div>
              <div className="flex-shrink-0 ml-0 md:ml-8">
                <VoiceButton size="lg" />
              </div>
            </div>
          </motion.div>
        </motion.section>

        <section className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-green-600 text-white flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <button className="text-green-600 font-medium flex items-center hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-20">
          <div className="bg-green-600 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust Voice to Law for their legal needs.
            </p>
            <Button variant="secondary" size="lg">
              Create Free Account
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
