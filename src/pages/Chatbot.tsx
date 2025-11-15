import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Download, Save, Sparkles } from 'lucide-react';
import { ChatMessage } from '../components/ChatMessage';
import { VoiceButton } from '../components/VoiceButton';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export function Chatbot() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      message: 'Hello! I am your AI legal assistant. How can I help you today?',
      isUser: false,
      timestamp: '10:30 AM',
    },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { message, isUser: true, timestamp: '10:31 AM' }]);
      setMessage('');
    }
  };

  const suggestions = [
    'What are tenant rights in Pakistan?',
    'How to file an FIR?',
    'Explain breach of contract',
    'Property transfer process',
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm overflow-hidden"
        >
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-lg">AI Legal Assistant</h2>
                  <p className="text-green-100 text-sm">Always here to help</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Save className="w-5 h-5" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((msg, index) => (
              <ChatMessage key={index} {...msg} />
            ))}
          </div>

          <div className="border-t border-gray-100 p-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setMessage(suggestion)}
                  className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm hover:bg-green-100 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <div className="flex items-end space-x-3">
              <div className="flex-1">
                <Input
                  placeholder="Type your legal question..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e: React.KeyboardEvent) => {
                    if (e.key === 'Enter') handleSend();
                  }}
                />
              </div>
              <VoiceButton size="sm" />
              <Button onClick={handleSend} className="px-6">
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
