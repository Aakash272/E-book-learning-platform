import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import type { ContactMessage } from '../types';

export function Contact() {
  const [message, setMessage] = useState<ContactMessage>({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! (Demo only)');
    setMessage({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-white" id="contact">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto md:max-w-none md:grid md:grid-cols-2 md:gap-8">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Contact Information
            </h2>
            <div className="mt-3">
              <p className="text-lg text-gray-500">
                Have questions? We're here to help. Send us a message and we'll respond as soon as possible.
              </p>
            </div>
            <div className="mt-8 space-y-6">
              <div className="flex items-center space-x-3">
                <Mail className="h-6 w-6 text-indigo-600" />
                <span className="text-base text-gray-500">viva college.example.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-6 w-6 text-indigo-600" />
                <span className="text-base text-gray-500">+91 38387 23838</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-6 w-6 text-indigo-600" />
                <span className="text-base text-gray-500">123 Learning viva college,virar 12345</span>
              </div>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 md:mt-0">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Send us a message
            </h2>
            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={message.name}
                    onChange={(e) => setMessage({ ...message, name: e.target.value })}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={message.email}
                    onChange={(e) => setMessage({ ...message, email: e.target.value })}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <div className="mt-1">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={message.message}
                    onChange={(e) => setMessage({ ...message, message: e.target.value })}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className="inline-flex justify-center items-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}