import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const { success } = useToast();

  const handleSendMessage = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setIsSending(false);
      success('Thank you! Your message has been sent to our traveler support team.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 600);
  };

  const faqs = [
    {
      q: 'How do I cancel or modify my hotel reservation?',
      a: 'You can cancel any upcoming booking from your "My Bookings" page. Click on the booking and choose "Cancel Booking". Cancellations made 48 hours prior to check-in are 100% refunded.',
    },
    {
      q: 'What is the difference between Wishlist and My Travel List?',
      a: 'Wishlist is for quickly liking hotels you want to revisit. My Travel List allows you to organize multiple custom trip folders (e.g. "Himachal Summer 2026"), add destinations, hotels, photos, and personal travel notes.',
    },
    {
      q: 'Are all taxes and GST included in the final booking price?',
      a: 'Yes, WanderLust provides complete transparency. The final total shown during booking checkout includes 12% GST/hospitality tax and service charges with zero hidden surprises.',
    },
    {
      q: 'How do I receive my booking confirmation voucher?',
      a: 'Immediately after confirming your reservation, an official digital receipt with your reference code is generated on screen and dispatched to your email. You can also print your receipt from the Bookings page.',
    },
    {
      q: 'How do I submit a hotel review?',
      a: 'Once signed in, open any hotel page or your "My Reviews" section and click "Write a Review" to share your rating and experience with fellow travelers.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 pb-20">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
          Support & Inquiries
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-content-primary">
          We're Here to Help You
        </h1>
        <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
          Have questions about a destination or need assistance with your booking? Reach out anytime.
        </p>
      </div>

      {/* Support Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-borderLight shadow-subtle space-y-2 text-center">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
            <Phone className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-content-primary">Telephone Support</h3>
          <p className="text-xs text-content-secondary">Instant booking and stay assistance</p>
          <p className="text-sm font-bold text-brand-600 pt-1">+91 1800 123 4567</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-borderLight shadow-subtle space-y-2 text-center">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-content-primary">Email Support</h3>
          <p className="text-xs text-content-secondary">General inquiries and travel support</p>
          <p className="text-sm font-bold text-brand-600 pt-1">support@wanderlust.com</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-borderLight shadow-subtle space-y-2 text-center">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-content-primary">Regional Offices</h3>
          <p className="text-xs text-content-secondary">Punjab & Himachal Pradesh</p>
          <p className="text-sm font-bold text-brand-600 pt-1">Sector 17, Chandigarh / The Mall, Shimla</p>
        </div>
      </div>

      {/* Contact Form & FAQ Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Form */}
        <form
          onSubmit={handleSendMessage}
          className="bg-white rounded-2xl p-6 sm:p-8 border border-borderLight shadow-subtle space-y-4"
        >
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-content-primary">Send Us a Message</h3>
            <p className="text-xs text-content-secondary">
              Fill out the form below and our team will respond within 24 hours.
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold text-content-primary block mb-1">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Nandini Sharma"
              className="w-full bg-white text-xs sm:text-sm font-medium p-2.5 rounded-xl border border-borderLight focus:border-brand-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-content-primary block mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="e.g. nandini@wanderlust.com"
              className="w-full bg-white text-xs sm:text-sm font-medium p-2.5 rounded-xl border border-borderLight focus:border-brand-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-content-primary block mb-1">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              placeholder="e.g. Inquiring about Himachal mountain cottages"
              className="w-full bg-white text-xs sm:text-sm font-medium p-2.5 rounded-xl border border-borderLight focus:border-brand-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-content-primary block mb-1">
              Message Details
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="How can our support team help your travel plans?"
              className="w-full bg-white text-xs sm:text-sm p-3 rounded-xl border border-borderLight focus:border-brand-600 focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{sending ? 'Sending Message...' : 'Send Message'}</span>
          </button>
        </form>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-content-primary flex items-center">
              <HelpCircle className="w-5 h-5 mr-2 text-brand-600" />
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-content-secondary">
              Find quick answers to common queries regarding reservations, wishlist and travel lists.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-borderLight shadow-subtle overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between font-semibold text-sm text-content-primary hover:bg-surface transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-content-secondary transition-transform duration-200 ${
                      activeFaq === idx ? 'rotate-180 text-brand-600' : ''
                    }`}
                  />
                </button>

                {activeFaq === idx && (
                  <div className="p-4 pt-0 text-xs sm:text-sm text-content-secondary leading-relaxed border-t border-borderLight animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
