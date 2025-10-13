import { useState } from 'react';
import { X, MapPin, Clock, User, Phone, Mail, ChevronLeft, ChevronRight, Heart, Share2, Flag } from 'lucide-react';
import type { Ad } from '../lib/supabase';

type AdDetailProps = {
  ad: Ad;
  onClose: () => void;
};

export default function AdDetail({ ad, onClose }: AdDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = ad.images && ad.images.length > 0
    ? ad.images
    : ['https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1200'];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>

            <div className="relative h-96 bg-gray-900">
              <img
                src={images[currentImageIndex]}
                alt={ad.title}
                className="w-full h-full object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                  >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                  >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 p-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{ad.title}</h1>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-pink-500" />
                        {timeAgo(ad.created_at)}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1 text-pink-500" />
                        {ad.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="w-10 h-10 rounded-full bg-pink-50 text-pink-500 hover:bg-pink-100 flex items-center justify-center transition-all duration-300">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-pink-50 text-pink-500 hover:bg-pink-100 flex items-center justify-center transition-all duration-300">
                      <Share2 className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-pink-50 text-pink-500 hover:bg-pink-100 flex items-center justify-center transition-all duration-300">
                      <Flag className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="text-4xl font-bold text-pink-500 mb-4">
                  ${ad.price.toLocaleString()}
                </div>

                {ad.category && (
                  <span className="inline-block px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-medium">
                    {ad.category.name}
                  </span>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {ad.description}
                </p>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-6 shadow-lg sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Seller Information</h3>

                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {ad.profile?.full_name || 'Anonymous User'}
                    </div>
                    <div className="text-sm text-gray-600">Member since 2024</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                    <Phone className="w-5 h-5" />
                    <span>Call Seller</span>
                  </button>

                  <button className="w-full px-6 py-3 bg-white border-2 border-pink-500 text-pink-500 rounded-xl font-semibold hover:bg-pink-50 transition-all duration-300 flex items-center justify-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>Send Message</span>
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="text-xs text-gray-600 space-y-2">
                    <p className="flex items-start">
                      <span className="text-pink-500 mr-2">•</span>
                      <span>Always meet in a safe, public location</span>
                    </p>
                    <p className="flex items-start">
                      <span className="text-pink-500 mr-2">•</span>
                      <span>Never send money in advance</span>
                    </p>
                    <p className="flex items-start">
                      <span className="text-pink-500 mr-2">•</span>
                      <span>Inspect items before purchase</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
