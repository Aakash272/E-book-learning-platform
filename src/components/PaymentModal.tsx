import React, { useState } from 'react';
import { X, CreditCard, Calendar, Lock, CheckCircle } from 'lucide-react';
import type { Book } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  book?: Book;
  isSubscription?: boolean;
}

export function PaymentModal({ isOpen, onClose, book, isSubscription = false }: PaymentModalProps) {
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({ ...prev, [name]: value }));
  };

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\s/g, '')
      .replace(/(\d{4})/g, '$1 ')
      .trim();
  };

  const getAmount = () => {
    if (isSubscription) {
      return '$9.99';
    }
    return book ? `$${book.price.toFixed(2)}` : '$0.00';
  };

  const getTitle = () => {
    if (isSubscription) {
      return 'Premium Subscription';
    }
    return book ? `Purchase: ${book.title}` : 'Purchase';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
          disabled={step === 'processing'}
        >
          <X className="h-6 w-6" />
        </button>
        
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{getTitle()}</h2>
          
          {step === 'details' && (
            <>
              <div className="mb-6">
                <div className="bg-indigo-50 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Amount to Pay</p>
                    <p className="text-2xl font-bold text-indigo-600">{getAmount()}</p>
                  </div>
                  {isSubscription && (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Billed monthly</p>
                      <p className="text-xs text-gray-500">Cancel anytime</p>
                    </div>
                  )}
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Card Number
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      name="cardNumber"
                      required
                      maxLength={19}
                      placeholder="1234 5678 9012 3456"
                      value={paymentDetails.cardNumber}
                      onChange={(e) => {
                        const formattedValue = formatCardNumber(e.target.value.replace(/[^\d]/g, ''));
                        setPaymentDetails({ ...paymentDetails, cardNumber: formattedValue });
                      }}
                      className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    name="cardName"
                    required
                    placeholder="John Doe"
                    value={paymentDetails.cardName}
                    onChange={handleInputChange}
                    className="px-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Expiry Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="expiryDate"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        value={paymentDetails.expiryDate}
                        onChange={(e) => {
                          let value = e.target.value.replace(/[^\d]/g, '');
                          if (value.length > 2) {
                            value = value.slice(0, 2) + '/' + value.slice(2);
                          }
                          setPaymentDetails({ ...paymentDetails, expiryDate: value });
                        }}
                        className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      CVV
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="cvv"
                        required
                        placeholder="123"
                        maxLength={3}
                        value={paymentDetails.cvv}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^\d]/g, '');
                          setPaymentDetails({ ...paymentDetails, cvv: value });
                        }}
                        className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Pay {getAmount()}
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 text-center mt-4">
                  Your payment information is secure. We use encryption to protect your data.
                </p>
              </form>
            </>
          )}
          
          {step === 'processing' && (
            <div className="py-8 text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="mt-4 text-lg font-medium text-gray-900">Processing Payment</p>
              <p className="mt-2 text-sm text-gray-500">Please wait while we process your payment...</p>
            </div>
          )}
          
          {step === 'success' && (
            <div className="py-8 text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <p className="mt-4 text-lg font-medium text-gray-900">Payment Successful!</p>
              <p className="mt-2 text-sm text-gray-500">
                {isSubscription 
                  ? 'Your premium subscription is now active.' 
                  : book 
                    ? `You can now download "${book.title}".` 
                    : 'Your purchase was successful.'}
              </p>
              <button
                onClick={onClose}
                className="mt-6 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}