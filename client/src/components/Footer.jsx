import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, Instagram, Facebook, Twitter, Youtube, Check } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { success } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    success('Thank you for subscribing to WanderLust travel updates!');
    setEmail('');
  };

  return (
    <footer className="bg-[#12111E] text-gray-300 pt-16 pb-12 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800/80">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-1.5 group inline-flex">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif italic text-brand-gold">
                Wanderlust
              </span>
              <span className="text-brand-gold font-serif italic font-bold">✈</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Making travel planning a little easier, one stay at a time. Discover authentic places, comfortable stays, and memorable journeys across India.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a
                href="#facebook"
                className="w-9 h-9 rounded-full bg-gray-800/80 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                className="w-9 h-9 rounded-full bg-gray-800/80 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                className="w-9 h-9 rounded-full bg-gray-800/80 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-600 transition-colors"
                aria-label="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                className="w-9 h-9 rounded-full bg-gray-800/80 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-600 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Company */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-white transition-colors">
                  Special Offers
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Press & Media
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Support */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Help Center & FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Top Destinations & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider">Top Destinations</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link to="/hotels?destination=Manali" className="px-2.5 py-1 bg-gray-800 hover:bg-brand-600 hover:text-white rounded-md transition-colors">
                Manali
              </Link>
              <Link to="/hotels?destination=Shimla" className="px-2.5 py-1 bg-gray-800 hover:bg-brand-600 hover:text-white rounded-md transition-colors">
                Shimla
              </Link>
              <Link to="/hotels?destination=Amritsar" className="px-2.5 py-1 bg-gray-800 hover:bg-brand-600 hover:text-white rounded-md transition-colors">
                Amritsar
              </Link>
              <Link to="/hotels?destination=Jaipur" className="px-2.5 py-1 bg-gray-800 hover:bg-brand-600 hover:text-white rounded-md transition-colors">
                Jaipur
              </Link>
              <Link to="/hotels?destination=Goa" className="px-2.5 py-1 bg-gray-800 hover:bg-brand-600 hover:text-white rounded-md transition-colors">
                Goa
              </Link>
              <Link to="/hotels?destination=Udaipur" className="px-2.5 py-1 bg-gray-800 hover:bg-brand-600 hover:text-white rounded-md transition-colors">
                Udaipur
              </Link>
            </div>

            <div className="pt-2">
              <p className="text-xs text-gray-400 mb-2">Subscribe for private deals and curated travel insights.</p>
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="bg-gray-800/90 text-sm text-white px-3 py-2 rounded-l-btn border border-gray-700 focus:outline-none focus:border-brand-500 w-full"
                />
                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-500 text-white px-3.5 py-2 rounded-r-btn transition-colors flex items-center justify-center flex-shrink-0"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 space-y-4 sm:space-y-0">
          <p>© 2026 WanderLust Inc. All rights reserved. Designed for discerning travelers.</p>
          <div className="flex space-x-6">
            <Link to="/contact" className="hover:text-gray-400 transition-colors">
              Terms
            </Link>
            <Link to="/contact" className="hover:text-gray-400 transition-colors">
              Privacy
            </Link>
            <Link to="/contact" className="hover:text-gray-400 transition-colors">
              Cookies
            </Link>
            <Link to="/contact" className="hover:text-gray-400 transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
