import React, { useState, useRef } from 'react';
import { Camera, Upload, X, ScanLine, BookOpen, ArrowLeft } from 'lucide-react';
import Webcam from 'react-webcam';
interface SellBooksProps {
  onBack: () => void;
}
export function SellBooks({ onBack }: SellBooksProps) {  const [isScanning, setIsScanning] = useState(false);
const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
const [showCamera, setShowCamera] = useState(false);
  const webcamRef = useRef<Webcam>(null);
  const [bookData, setBookData] = useState({
title: '',
author: '',
    price: '',
    description: ''
  });

  const handleCapture = () => {
 if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
   if (imageSrc) {
  setCapturedImage(imageSrc);
        setShowCamera(false);
   simulateScan();
      }
    }
  };

  const simulateScan = () => {
    setIsScanning(true);
   setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress(prev => {
    if (prev >= 100) {
   clearInterval(interval);
  setIsScanning(false);
  return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

const handleSubmit = (e: React.FormEvent) => {
   e.preventDefault();
    alert('Book listed successfully! (Demo only)');
  setCapturedImage(null);
    setBookData({
  title: '',
     author: '',
      price: '',
      description: ''
    });
    onBack();
  };

  return (
 <div className="max-w-2xl mx-auto px-4 py-8" id="sell">
   <div className="flex items-center mb-8">
  <button
     onClick={onBack}
    className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
        >
     <ArrowLeft className="h-6 w-6 text-gray-600" />
    </button>
        <h2 className="text-3xl font-bold text-gray-900">Sell Your Books</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Book Cover Photo</h3>
            
     {!isScanning && !capturedImage && !showCamera && (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
    <div className="flex flex-col items-center text-center">
                  <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
       <h4 className="text-lg font-medium text-gray-900 mb-2">Scan Your Book</h4>
                  <p className="text-sm text-gray-500 mb-6">
          Place your book cover in the scanning area and click the button below
                  </p>
                  <div className="flex space-x-4">
                    <button
                      type="button"
              onClick={() => setShowCamera(true)}
                      className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                    >
      <Camera className="h-5 w-5 mr-2" />
                      Start Camera
       </button>
       <button
         type="button"
            className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-md shadow-sm text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
           <Upload className="h-5 w-5 mr-2" />
                      Upload Photo
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showCamera && (
              <div className="relative">
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  screenshotFormat="image/jpeg"
                  className="w-full rounded-lg"
                />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
                  <button
                    type="button"
                    onClick={handleCapture}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Capture Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCamera(false)}
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {isScanning && (
              <div className="relative border-2 border-indigo-500 rounded-lg p-4 min-h-[300px] bg-gray-50">
                <div 
                  className="absolute left-0 top-0 w-full h-1 bg-indigo-600 transition-transform duration-300"
                  style={{ 
                    transform: `translateY(${Math.min(300, scanProgress * 3)}px)`,
                    opacity: 0.6 
                  }}
                />
                
                <div className="absolute inset-0 border-2 border-indigo-500 rounded-lg">
                  <div className="absolute inset-x-0 top-0 h-1/4 border-b border-indigo-500 border-dashed"></div>
                  <div className="absolute inset-x-0 bottom-0 h-1/4 border-t border-indigo-500 border-dashed"></div>
                  <div className="absolute inset-y-0 left-0 w-1/4 border-r border-indigo-500 border-dashed"></div>
                  <div className="absolute inset-y-0 right-0 w-1/4 border-l border-indigo-500 border-dashed"></div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <ScanLine className="h-12 w-12 text-indigo-600 animate-pulse" />
                    <p className="mt-4 text-indigo-600 font-medium">
                      Scanning... {scanProgress}%
                    </p>
                  </div>
                </div>
              </div>
            )}

            {capturedImage && !isScanning && (
              <div className="relative">
                <img
                  src={capturedImage}
                  alt="Scanned book cover"
                  className="w-full rounded-lg shadow-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setCapturedImage(null);
                    setShowCamera(false);
                  }}
                  className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors duration-200"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-2 right-2 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Scan Complete
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Book Title
              </label>
              <input
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500"
                value={bookData.title}
                onChange={(e) => setBookData({ ...bookData, title: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Author
              </label>
              <input
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500"
                value={bookData.author}
                onChange={(e) => setBookData({ ...bookData, author: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Price ($)
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500"
                value={bookData.price}
                onChange={(e) => setBookData({ ...bookData, price: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows={4}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500"
                value={bookData.description}
                onChange={(e) => setBookData({ ...bookData, description: e.target.value })}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
        >
          <Upload className="h-5 w-5 mr-2" />
          List Book for Sale
        </button>
      </form>
    </div>
  );
}