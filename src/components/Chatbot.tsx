import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Minimize2, Maximize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your eBook Learning Platform assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [messages, isOpen, isMinimized]);

  const handleSendMessage = (e: React.FormEvent) => {
 e.preventDefault();
    
  if (!message.trim()) return;

 const userMessage: Message = {
   id: Date.now().toString(),
text: message,
   sender: 'user',
     timestamp: new Date()
    }; 
    setMessages(prev => [...prev, userMessage]);
 setMessage('');
    setTimeout(() => {
      const botResponse = getBotResponse(message);
 const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
   sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
    }, 600);
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerCaseMessage = userMessage.toLowerCase();
    
    if (lowerCaseMessage.includes('download') || lowerCaseMessage.includes('get book')) {
      return 'To download a book, browse our collection and click the download button. You get 2 free downloads before needing to purchase.';
    } else if (lowerCaseMessage.includes('sell') || lowerCaseMessage.includes('selling')) {
      return 'You can sell your books by clicking on "Sell Books" in the navigation menu. You\'ll need to provide details about your book and set a price.';
    } else if (lowerCaseMessage.includes('account') || lowerCaseMessage.includes('profile')) {
      return 'Click on your name in the top right corner to access your profile. There you can see your downloaded books, purchased books, and books you\'ve sold.';
    } else if (lowerCaseMessage.includes('payment') || lowerCaseMessage.includes('purchase')) {
      return 'We accept various payment methods including credit cards and digital wallets. All transactions are secure and encrypted.';
    } else if (lowerCaseMessage.includes('contact') || lowerCaseMessage.includes('help')) {
      return 'For additional help, scroll down to the Contact section where you can send us a message directly.';
    } else if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      return 'Hello! How can I assist you with eBook Learning Platform today?';
    } else if (lowerCaseMessage.includes('thank')) {
      return 'You\'re welcome! Is there anything else I can help you with?';
    } else {
      return 'I\'m not sure I understand. Could you try rephrasing your question? You can ask about downloading books, selling books, your account, or contact information.';
    }
  };

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <>
      {/* Chatbot button */}
      <button
        onClick={toggleChatbot}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg z-40 transition-colors duration-200 ${
          isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-indigo-600 hover:bg-indigo-700'
        } text-white`}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
      
      {/* Chatbot window */}
      {isOpen && (
        <div 
          className={`fixed bottom-20 right-6 w-80 sm:w-96 bg-white rounded-lg shadow-xl z-40 overflow-hidden transition-all duration-300 ease-in-out ${
            isMinimized ? 'h-14' : 'h-[30rem] max-h-[80vh]'
          }`}
        >
          {/* Header */}
          <div className="bg-indigo-600 text-white p-3 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <h3 className="font-medium">eBook Assistant</h3>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={toggleMinimize}
                className="text-white hover:text-indigo-200 transition-colors"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-indigo-200 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          {/* Messages */}
          {!isMinimized && (
            <>
              <div className="p-3 h-[calc(100%-7rem)] overflow-y-auto bg-gray-50">
                <div className="space-y-3">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          msg.sender === 'user'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-800'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className="text-xs mt-1 opacity-70">
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </div>
              
              {/* Input */}
              <form onSubmit={handleSendMessage} className="p-3 border-t">
                <div className="flex items-center space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 py-2 px-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}