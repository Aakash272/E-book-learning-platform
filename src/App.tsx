import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BookCard } from './components/BookCard';
import { Contact } from './components/Contact';
import ForumSection from './components/ForumSection';
import { SignUpModal } from './components/SignUpModal';
import { SellBooks } from './components/SellBooks';
import { ProfileModal } from './components/ProfileModal';
import { Chatbot } from './components/Chatbot';
import { PaymentModal } from './components/PaymentModal';
import { AdminPanel } from './components/AdminPanel';
import { mockBooks, currentUser } from './data';
import type { Book } from './types';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [showSignUp, setShowSignUp] = useState(false);
  const [showSellBooks, setShowSellBooks] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | undefined>();
  const [isSubscriptionPayment, setIsSubscriptionPayment] = useState(false);
  const [userType, setUserType] = useState<'student' | 'admin' | null>(null);
  const [showStore, setShowStore] = useState(false);

  const categories = Array.from(
    new Set(mockBooks.map((book) => book.category))
  );

  const filteredBooks = mockBooks.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLogin = (type: 'student' | 'admin') => {
    setUserType(type);
    setShowSignUp(false);
    setShowStore(true);
  };

  const handleDownload = (book: Book) => {
    if (!userType) {
      setShowSignUp(true);
      return;
    }

    if (currentUser.downloadedBooks >= 2) {
      setSelectedBook(book);
      setIsSubscriptionPayment(false);
      setShowPayment(true);
    } else {
      alert(`Downloading ${book.title}... (This is a demo)`);
    }
  };

  const handleSubscription = () => {
    setSelectedBook(undefined);
    setIsSubscriptionPayment(true);
    setShowPayment(true);
  };

  const handleNavigation = (section: string) => {
    if (section === 'store') {
      if (!userType) {
        setShowSignUp(true);
        return;
      }
      setShowStore(true);
      setShowSellBooks(false);
    } else if (section === 'sell') {
      if (!userType) {
        setShowSignUp(true);
        return;
      }
      setShowSellBooks(true);
      setShowStore(false);
    } else {
      setShowSellBooks(false);
      setShowStore(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onNavigate={handleNavigation}
        onProfileClick={() => setShowProfile(true)}
        onSubscribe={handleSubscription}
      />

      {userType === 'admin' ? (
        <AdminPanel />
      ) : (
        <>
          {!showSellBooks && !showStore && <Hero onSellClick={() => handleNavigation('sell')} />}
          
          {showSellBooks ? (
            <SellBooks onBack={() => setShowSellBooks(false)} />
          ) : showStore ? (
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="store">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div className="relative flex-1 max-w-lg">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search books by title or author..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="rounded-lg border border-gray-300 py-2 pl-3 pr-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            </main>
          ) : null}

          <Contact />
          <div style={{ border: '2px solid red', padding: '20px', margin: '20px 0' }}>
            <h2>Test Forum Section</h2>
            <ForumSection />
          </div>
        </>
      )}

      <SignUpModal
        isOpen={showSignUp}
        onClose={() => setShowSignUp(false)}
        onLogin={handleLogin}
      />

      <ProfileModal
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
        user={currentUser}
      />

      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        book={selectedBook}
        isSubscription={isSubscriptionPayment}
      />
      
      <Chatbot />
    </div>
  );
}

export default App;