import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Clock,
  CheckCircle2,
  Calendar,
  Sparkles,
  Users,
  Search,
  ArrowRight,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Experiences = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [bookingExperience, setBookingExperience] = useState(null);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [experienceDate, setExperienceDate] = useState('');
  const [participants, setParticipants] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { success } = useToast();

  const experiences = [
    {
      id: 1,
      title: 'Golden Temple & Community Langar Tour',
      location: 'Amritsar, Punjab',
      state: 'Punjab',
      category: 'Cultural & Spiritual',
      duration: '4 Hours',
      difficulty: 'Easy',
      price: '₹799',
      image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80',
      description: 'Experience sacred morning hymns, historic heritage walks through the old city, and volunteer at the world’s largest community kitchen.',
      highlights: ['Morning Darshan guide', 'Langar seva participation', 'Old city street walk'],
    },
    {
      id: 2,
      title: 'Tandem Paragliding Flight at Billing',
      location: 'Bir Billing, Himachal Pradesh',
      state: 'Himachal Pradesh',
      category: 'Adventure',
      duration: '30 Mins Air Time',
      difficulty: 'Moderate',
      price: '₹2,499',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      description: 'Soar like an eagle above the lush Kangra Valley with licensed tandem pilots from the world-famous Billing launch site.',
      highlights: ['GoPro 4K video recording', 'Certified tandem pilot', 'Safety gear provided'],
    },
    {
      id: 3,
      title: 'Triund Ridge Panoramic Day Trek',
      location: 'McLeod Ganj / Dharamshala, Himachal Pradesh',
      state: 'Himachal Pradesh',
      category: 'Nature & Treks',
      duration: 'Full Day (7 Hours)',
      difficulty: 'Moderate',
      price: '₹1,299',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
      description: 'Scenic hiking trail through oak and rhododendron forests leading to breathtaking views of the snow-clad Dhauladhar ranges.',
      highlights: ['Certified mountain guide', 'Trail snacks & hot tea', 'Dhauladhar panoramic view'],
    },
    {
      id: 4,
      title: 'Old Manali Apple Orchard & Cafe Trail',
      location: 'Manali, Himachal Pradesh',
      state: 'Himachal Pradesh',
      category: 'Heritage & Food',
      duration: '3 Hours',
      difficulty: 'Easy',
      price: '₹599',
      image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80',
      description: 'Stroll through cedar groves and traditional wooden Himachali homes, stopping at iconic local bakeries and live music cafes.',
      highlights: ['Local food tastings', 'Apple orchard walk', 'Manu Temple history'],
    },
    {
      id: 5,
      title: 'Solang Valley Snow Adventure & Ziplining',
      location: 'Solang Valley, Himachal Pradesh',
      state: 'Himachal Pradesh',
      category: 'Adventure',
      duration: '5 Hours',
      difficulty: 'Moderate',
      price: '₹1,899',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      description: 'High-altitude thrills including snow scooter rides, quad biking, and a 500-meter scenic valley zipline.',
      highlights: ['Zipline crossing', 'Snow sports gear', 'Valley roundtrip transfer'],
    },
    {
      id: 6,
      title: 'Sukhna Lake Birdwatching & Rock Garden Walk',
      location: 'Chandigarh, Punjab',
      state: 'Punjab',
      category: 'Nature & Treks',
      duration: '3 Hours',
      difficulty: 'Easy',
      price: '₹499',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      description: 'Peaceful morning walk along the foothills of Shivalik hills, spot migratory birds and explore Nek Chand’s iconic Rock Garden.',
      highlights: ['Binoculars provided', 'Rock Garden entry included', 'Botanical garden stop'],
    },
    {
      id: 7,
      title: 'Spiti Valley High-Altitude Stargazing',
      location: 'Kaza / Spiti Valley, Himachal Pradesh',
      state: 'Himachal Pradesh',
      category: 'Nature & Treks',
      duration: '4 Hours (Night)',
      difficulty: 'Easy',
      price: '₹1,499',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
      description: 'Witness the Milky Way galaxy in pristine zero-pollution night skies at 12,000 ft altitude with an astronomy guide.',
      highlights: ['Telescope viewing', 'Astrophotography assistance', 'Hot cinnamon kahwa'],
    },
    {
      id: 8,
      title: 'Patiala Royal Sheesh Mahal & Food Trail',
      location: 'Patiala, Punjab',
      state: 'Punjab',
      category: 'Heritage & Food',
      duration: '4 Hours',
      difficulty: 'Easy',
      price: '₹899',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      description: 'Explore royal Punjabi architecture at Qila Mubarak and Sheesh Mahal, followed by authentic Patiala lassi and kulcha tasting.',
      highlights: ['Heritage palace entry', 'Authentic culinary tasting', 'Local historian guide'],
    },
  ];

  const filteredExperiences = experiences.filter((exp) => {
    const matchesCategory =
      selectedCategory === 'All' || exp.category === selectedCategory;
    const matchesSearch =
      exp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      success(`Experience "${bookingExperience.title}" enquiry submitted! Our concierge will contact you.`);
      setBookingExperience(null);
      setGuestName('');
      setGuestPhone('');
      setExperienceDate('');
    }, 600);
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-[#18162B] text-white py-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 filter blur-[1px]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=2560&q=85')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#18162B]/85 via-[#18162B]/60 to-[#18162B]/90" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-brand-gold text-xs font-semibold uppercase tracking-wider border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Activities & Tours</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Authentic Indian Experiences
          </h1>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-xl mx-auto">
            From spiritual heritage in Amritsar to high-altitude paragliding in Himachal. Create unforgettable memories on every trip.
          </p>

          {/* Search Box */}
          <div className="pt-4 max-w-md mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-content-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search paragliding, trek, food trail..."
                className="w-full bg-white text-content-primary pl-11 pr-4 py-3 rounded-xl text-sm font-medium shadow-elevated focus:outline-none focus:ring-2 focus:ring-brand-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-borderLight pb-4">
          {['All', 'Cultural & Spiritual', 'Adventure', 'Nature & Treks', 'Heritage & Food'].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white text-content-secondary hover:text-content-primary hover:bg-surface border border-borderLight'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
      </div>

      {/* Experiences Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-content-primary">
            Curated Experiences ({filteredExperiences.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredExperiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-2xl overflow-hidden border border-borderLight shadow-subtle hover:shadow-cardHover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/50 backdrop-blur-md text-white">
                    {exp.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-600 text-white shadow-sm">
                    {exp.price}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center text-xs text-content-secondary mb-1">
                    <MapPin className="w-3 h-3 mr-1 text-brand-600" />
                    <span>{exp.location}</span>
                  </div>

                  <h3 className="text-base font-bold text-content-primary line-clamp-1">{exp.title}</h3>
                  <p className="text-xs text-content-secondary mt-1 line-clamp-2 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="mt-2.5 space-y-1">
                    {exp.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="flex items-center text-[11px] text-content-secondary space-x-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-borderLight flex items-center justify-between text-xs">
                  <div className="flex items-center text-content-muted text-[11px]">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{exp.duration}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBookingExperience(exp)}
                    className="px-3.5 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors"
                  >
                    Enquire / Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enquiry / Booking Modal */}
      {bookingExperience && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-borderLight space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-borderLight">
              <div>
                <span className="text-[10px] font-bold uppercase text-brand-600">Experience Enquiry</span>
                <h3 className="text-base font-bold text-content-primary line-clamp-1">
                  {bookingExperience.title}
                </h3>
              </div>
              <button
                onClick={() => setBookingExperience(null)}
                className="text-xs text-content-muted hover:text-content-primary font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Nandini Sharma"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 bg-white border border-borderLight rounded-xl text-xs sm:text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-content-primary mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 bg-white border border-borderLight rounded-xl text-xs sm:text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-content-primary mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={experienceDate}
                    onChange={(e) => setExperienceDate(e.target.value)}
                    required
                    className="w-full px-3 py-2 bg-white border border-borderLight rounded-xl text-xs focus:outline-none focus:border-brand-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-content-primary mb-1">Participants</label>
                  <select
                    value={participants}
                    onChange={(e) => setParticipants(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-borderLight rounded-xl text-xs focus:outline-none focus:border-brand-600"
                  >
                    <option value={1}>1 Person</option>
                    <option value={2}>2 Persons</option>
                    <option value={3}>3 Persons</option>
                    <option value={4}>4+ Persons</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-brand-50/70 rounded-xl border border-brand-100 flex items-center justify-between text-xs font-semibold text-brand-800">
                <span>Tariff per person</span>
                <span className="text-sm font-bold text-brand-600">{bookingExperience.price}</span>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setBookingExperience(null)}
                  className="px-4 py-2 text-xs font-semibold text-content-secondary hover:text-content-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 text-xs font-semibold bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Confirm Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Experiences;
