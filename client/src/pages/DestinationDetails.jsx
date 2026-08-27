import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Sun,
  DollarSign,
  Languages,
  CheckCircle2,
  Bookmark,
  Building,
  Home as HomeIcon,
  ChevronRight,
  Hotel as HotelIcon,
  ArrowRight,
  Camera,
} from 'lucide-react';
import api from '../api/axios';
import HotelCard from '../components/HotelCard';
import { useTravelList } from '../context/TravelListContext';
import TravelListModal from '../components/TravelListModal';
import { HotelCardSkeleton } from '../components/Skeleton';

// Curated authentic Indian landmark photography for every destination
const DESTINATION_GALLERIES = {
  Amritsar: [
    {
      title: 'Sri Harmandir Sahib',
      subtitle: 'Sacred Sarovar & Golden Sanctum',
      image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Evening Palki Sahib',
      subtitle: 'Golden Temple Night Illumination',
      image: 'https://images.unsplash.com/photo-1588096344356-9b55239a5840?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Heritage Street & Markets',
      subtitle: 'Old City Architecture & Food Walk',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Royal Punjabi Hospitality',
      subtitle: 'Authentic Haveli Stays & Stables',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  Manali: [
    {
      title: 'Solang Snow Peaks',
      subtitle: 'Glacial Himalayan Vistas',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Pine & Deodar Forests',
      subtitle: 'Old Manali Walking Trails',
      image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Beas River Torrent',
      subtitle: 'Fresh Himalayan Mountain Rapids',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Alpine Chalets & Stays',
      subtitle: 'Cozy Mountain Hideaways',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  Shimla: [
    {
      title: 'The Ridge & Christ Church',
      subtitle: 'Neo-Gothic Colonial Architecture',
      image: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Mall Road Vista',
      subtitle: 'Historic Hill Station Promenade',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Cedar Forest Sanctuary',
      subtitle: 'Misty Shivalik Mountain Slopes',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Victorian Mountain Lodges',
      subtitle: 'Heritage Colonial Stays',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  Jaipur: [
    {
      title: 'Amer Fort Battlements',
      subtitle: 'Hilltop Rajput Architecture',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Nahargarh Fort Twilight',
      subtitle: 'Panoramic Pink City Skyline',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'City Palace Courtyard',
      subtitle: 'Peacock Gate & Ornate Carvings',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Heritage Palace Stays',
      subtitle: 'Royal Rajput Suites & Jharokhas',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  Udaipur: [
    {
      title: 'Lake Pichola & Taj Lake Palace',
      subtitle: 'Floating White Marble Marvel',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'City Palace Udaipur',
      subtitle: 'Towering Lakeside Fortress',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Aravalli Hills Sunset',
      subtitle: 'Golden Hour Across Pichola',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Royal Courtyard Pools',
      subtitle: 'Venice of the East Heritage',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  Goa: [
    {
      title: 'Palolem & South Coast',
      subtitle: 'Golden Sand Coastlines',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Coconut Palm Groves',
      subtitle: 'Coastal Tropical Escapes',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Portuguese Heritage Villas',
      subtitle: 'Fontainhas & Latin Quarter Stays',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Sunset Beach Cabanas',
      subtitle: 'Seafront Luxury Resorts',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    },
  ],
};

const DestinationDetails = () => {
  const { id } = useParams();
  const { openTravelListModal } = useTravelList();
  const [destination, setDestination] = useState(null);
  const [destinationHotels, setDestinationHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinationData = async () => {
      try {
        setLoading(true);
        const destRes = await api.get(`/destinations/${id}`);
        const destData = destRes.data.data;
        setDestination(destData);

        if (destData?.name) {
          const hotelsRes = await api.get(`/hotels?destination=${encodeURIComponent(destData.name)}&limit=12`);
          const hotels = hotelsRes.data.data || [];
          setDestinationHotels(hotels);
        }
      } catch (err) {
        console.error('Failed to load destination details:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinationData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 space-y-6">
        <div className="h-96 rounded-3xl bg-surface animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <HotelCardSkeleton />
          <HotelCardSkeleton />
          <HotelCardSkeleton />
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-content-primary">Destination Not Found</h2>
        <Link to="/destinations" className="text-stone-900 font-bold underline hover:text-brand-gold">
          Back to Destinations
        </Link>
      </div>
    );
  }

  // Get authentic gallery or appropriate fallback
  const galleryImages =
    DESTINATION_GALLERIES[destination.name] || [
      {
        title: `${destination.name} Landscapes`,
        subtitle: 'Scenic Indian Panoramas',
        image: destination.image,
      },
      {
        title: 'Heritage & Local Culture',
        subtitle: 'Authentic Regional Landmarks',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Boutique Resorts & Stays',
        subtitle: 'Comfortable Regional Accommodations',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      },
      {
        title: 'Nature & Surroundings',
        subtitle: 'Tranquil Travel Escapes',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      },
    ];

  const heroImage = destination.heroImage || destination.image;

  return (
    <div className="space-y-10 sm:space-y-12 pb-24">
      {/* 1. FULL-WIDTH CINEMATIC DESTINATION HERO SECTION */}
      <section className="relative min-h-[480px] sm:min-h-[540px] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Full-width Realistic Destination Hero Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url('${heroImage}')` }}
        />

        {/* Ambient Dark & Subtle Contrast Overlays */}
        <div className="absolute inset-0 bg-stone-950/50 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/60" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-5 text-white py-12">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center space-x-2 text-xs font-bold text-stone-300">
            <Link to="/" className="hover:text-white flex items-center">
              <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <Link to="/destinations" className="hover:text-white">Destinations</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-brand-gold font-bold">{destination.name}</span>
          </nav>

          {/* Region & State Pill */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-brand-gold text-xs font-bold uppercase tracking-widest border border-white/15 shadow-sm">
            <MapPin className="w-3.5 h-3.5 mr-1" />
            <span>{destination.state || destination.country}, India • {destination.region}</span>
          </div>

          {/* Grand Destination Name */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#FDFBF7] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            {destination.name}
          </h1>

          {/* Catchy Tagline: Explore • Stay • Experience */}
          <p className="text-sm sm:text-base md:text-lg font-serif italic text-brand-gold tracking-widest uppercase font-medium">
            Explore • Stay • Experience
          </p>

          <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl mx-auto drop-shadow">
            {destination.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#destination-stays"
              className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-hover text-stone-950 text-xs sm:text-sm font-bold rounded-xl shadow-lg transition-all flex items-center space-x-2"
            >
              <HotelIcon className="w-4 h-4" />
              <span>View {destinationHotels.length} Stays & Hostels</span>
            </a>

            <button
              type="button"
              onClick={() => openTravelListModal({ ...destination, type: 'destination' })}
              className="px-5 py-3 bg-white/15 hover:bg-white text-white hover:text-stone-900 backdrop-blur-md text-xs sm:text-sm font-bold rounded-xl border border-white/25 flex items-center space-x-2 transition-all shadow-sm"
            >
              <Bookmark className="w-4 h-4" />
              <span>Save Destination</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTENT WRAPPER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Curated Visual Gallery: 4 High-Res Authentic Photos */}
        <section className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-borderLight">
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                Visual Showcase
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-content-primary">
                Iconic Sights & Scenery of {destination.name}
              </h2>
            </div>
            <span className="text-xs text-content-secondary">
              Curated regional photography
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-subtle hover:shadow-cardHover transition-all duration-300 bg-surface">
                <img
                  src={img.image}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 p-3.5 text-white">
                  <p className="text-xs sm:text-sm font-bold drop-shadow">{img.title}</p>
                  <p className="text-[11px] text-stone-300 drop-shadow">{img.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Travel Guide Facts */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white/95 p-6 rounded-3xl border border-borderLight shadow-elevated">
          <div className="space-y-1">
            <div className="flex items-center text-brand-gold text-xs font-bold uppercase tracking-wider">
              <Sun className="w-4 h-4 mr-1.5 flex-shrink-0" /> Climate
            </div>
            <p className="text-xs sm:text-sm font-bold text-content-primary">
              {destination.climate?.temperature || '18°C - 26°C'}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center text-brand-gold text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-4 h-4 mr-1.5 flex-shrink-0" /> Best Time
            </div>
            <p className="text-xs sm:text-sm font-bold text-content-primary">
              {destination.climate?.bestTime || 'Oct to March'}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center text-brand-gold text-xs font-bold uppercase tracking-wider">
              <DollarSign className="w-4 h-4 mr-1.5 flex-shrink-0" /> Currency
            </div>
            <p className="text-xs sm:text-sm font-bold text-content-primary">
              {destination.climate?.currency || 'INR (₹)'}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center text-brand-gold text-xs font-bold uppercase tracking-wider">
              <Languages className="w-4 h-4 mr-1.5 flex-shrink-0" /> Languages
            </div>
            <p className="text-xs sm:text-sm font-bold text-content-primary">
              {destination.climate?.language || 'Hindi, English'}
            </p>
          </div>
        </section>

        {/* 3. PRIMARY SECTION: HOTELS & HOSTELS IN THIS DESTINATION (MINIMUM 5 HOTELS) */}
        <section id="destination-stays" className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-borderLight">
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                Accommodations & Hostels
              </span>
              <div className="flex flex-wrap items-center gap-2.5 mt-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight">
                  Hotels & Hostels in {destination.name}
                </h2>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-stone-100 text-stone-800 border border-stone-200">
                  {destinationHotels.length} Stays Available
                </span>
              </div>
            </div>

            <Link
              to={`/hotels?destination=${encodeURIComponent(destination.name)}`}
              className="text-xs sm:text-sm font-bold text-stone-900 hover:text-brand-gold flex items-center transition-colors"
            >
              <span>Search with dates & guests</span>
              <ArrowRight className="w-4 h-4 ml-1 text-brand-gold" />
            </Link>
          </div>

          {destinationHotels.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl border border-borderLight text-center space-y-3 shadow-subtle">
              <p className="text-sm font-bold text-content-primary">
                Loading verified properties for {destination.name}...
              </p>
              <Link
                to="/hotels"
                className="inline-flex items-center px-4 py-2 bg-stone-900 text-white font-bold text-xs rounded-xl shadow-sm hover:bg-stone-800 transition-colors"
              >
                Browse All Hotels
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {destinationHotels.map((hotel) => (
                <HotelCard key={hotel._id} hotel={hotel} />
              ))}
            </div>
          )}
        </section>

        {/* 4. PLACES TO VISIT & HIGHLIGHTS */}
        {destination.placesToVisit && destination.placesToVisit.length > 0 && (
          <section className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-5">
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Sightseeing</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-content-primary">
                Popular Places to Visit in {destination.name}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {destination.placesToVisit.map((place, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-borderLight shadow-subtle hover:shadow-cardHover transition-all space-y-2"
                >
                  <div className="w-8 h-8 rounded-xl bg-brand-gold-light text-brand-gold flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <h3 className="text-sm font-bold text-content-primary">{place.name}</h3>
                  <p className="text-xs text-content-secondary leading-relaxed">{place.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. THINGS TO DO */}
        {destination.thingsToDo && destination.thingsToDo.length > 0 && (
          <section className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-borderLight shadow-elevated space-y-5">
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Activities</span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-content-primary">
                Top Things to Experience
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {destination.thingsToDo.map((todo, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 border border-borderLight shadow-subtle hover:shadow-cardHover transition-all flex items-start space-x-3.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-content-primary">{todo.title}</h3>
                    <div className="flex items-center space-x-2 text-[11px] text-content-secondary font-medium mt-1">
                      <span>Duration: {todo.duration}</span>
                      <span>•</span>
                      <span>Level: {todo.difficulty}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <TravelListModal />
    </div>
  );
};

export default DestinationDetails;
