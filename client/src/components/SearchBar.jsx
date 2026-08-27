import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Hotel,
  Compass,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  X,
} from 'lucide-react';
import {
  format,
  addDays,
  startOfDay,
  parseISO,
  isBefore,
  isAfter,
  isEqual,
  addMonths,
  subMonths,
} from 'date-fns';

const SearchBar = ({
  initialDestination = '',
  initialCheckIn = '',
  initialCheckOut = '',
  initialGuests = 2,
  compact = false,
}) => {
  const navigate = useNavigate();
  const searchBarRef = useRef(null);

  const [activeTab, setActiveTab] = useState('hotels');
  const [destination, setDestination] = useState(initialDestination);

  // Dynamic React state for dates and guests
  const [checkIn, setCheckIn] = useState(initialCheckIn || '');
  const [checkOut, setCheckOut] = useState(initialCheckOut || '');
  const [guests, setGuests] = useState(initialGuests || 2);

  // Popover state: null | 'checkIn' | 'checkOut' | 'guests'
  const [openPicker, setOpenPicker] = useState(null);

  // Calendar viewed month state
  const [viewMonth, setViewMonth] = useState(() => {
    if (initialCheckIn) {
      try {
        return parseISO(initialCheckIn);
      } catch (e) {}
    }
    return new Date();
  });

  // Validation error state
  const [validationError, setValidationError] = useState('');

  // Close popovers on click outside or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target)) {
        setOpenPicker(null);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenPicker(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Format date display for field label (e.g. '09/15')
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return 'Add date';
    try {
      const d = parseISO(dateStr);
      return format(d, 'MM/dd');
    } catch (e) {
      return dateStr;
    }
  };

  // Open calendar with the appropriate month in view
  const handleOpenCalendar = (type) => {
    setValidationError('');
    const targetDateStr = type === 'checkIn' ? checkIn : checkOut;
    if (targetDateStr) {
      try {
        setViewMonth(parseISO(targetDateStr));
      } catch (e) {
        setViewMonth(new Date());
      }
    } else if (type === 'checkOut' && checkIn) {
      try {
        setViewMonth(parseISO(checkIn));
      } catch (e) {
        setViewMonth(new Date());
      }
    } else {
      setViewMonth(new Date());
    }
    setOpenPicker(openPicker === type ? null : type);
  };

  // Month navigation in calendar
  const today = startOfDay(new Date());
  const isCurrentMonthView =
    viewMonth.getFullYear() === today.getFullYear() &&
    viewMonth.getMonth() === today.getMonth();

  const handlePrevMonth = () => {
    if (!isCurrentMonthView) {
      setViewMonth(subMonths(viewMonth, 1));
    }
  };

  const handleNextMonth = () => {
    setViewMonth(addMonths(viewMonth, 1));
  };

  // Handle date selection from calendar
  const handleSelectDate = (dateObj, type) => {
    const dateStr = format(dateObj, 'yyyy-MM-dd');
    setValidationError('');

    if (type === 'checkIn') {
      setCheckIn(dateStr);

      // If checkOut is missing or before/on checkIn, advance to checkOut picker
      if (!checkOut || isBefore(parseISO(checkOut), addDays(dateObj, 1)) || isEqual(parseISO(checkOut), dateObj)) {
        const nextDay = format(addDays(dateObj, 1), 'yyyy-MM-dd');
        setCheckOut(nextDay);
        setViewMonth(dateObj);
        setOpenPicker('checkOut');
      } else {
        setOpenPicker(null);
      }
    } else if (type === 'checkOut') {
      if (checkIn && (isBefore(dateObj, parseISO(checkIn)) || isEqual(dateObj, parseISO(checkIn)))) {
        setValidationError('Check-out date must be after check-in date.');
        return;
      }
      setCheckOut(dateStr);
      setOpenPicker(null);
    }
  };

  // Handle search submission with validation
  const handleSearch = (e) => {
    e.preventDefault();
    setValidationError('');

    const query = destination.trim();

    if (activeTab === 'destinations') {
      navigate(`/destinations${query ? `?q=${encodeURIComponent(query)}` : ''}`);
      return;
    }

    if (activeTab === 'experiences') {
      navigate(`/experiences${query ? `?q=${encodeURIComponent(query)}` : ''}`);
      return;
    }

    // Hotels search validation
    if (!checkIn) {
      setValidationError('Please select a check-in date.');
      handleOpenCalendar('checkIn');
      return;
    }

    if (!checkOut) {
      setValidationError('Please select a check-out date.');
      handleOpenCalendar('checkOut');
      return;
    }

    const checkInDate = parseISO(checkIn);
    const checkOutDate = parseISO(checkOut);

    if (isBefore(checkInDate, today)) {
      setValidationError('Check-in date cannot be in the past.');
      handleOpenCalendar('checkIn');
      return;
    }

    if (isBefore(checkOutDate, checkInDate) || isEqual(checkOutDate, checkInDate)) {
      setValidationError('Check-out date must be after check-in date.');
      handleOpenCalendar('checkOut');
      return;
    }

    if (!guests || guests < 1) {
      setValidationError('Please select at least 1 guest.');
      setOpenPicker('guests');
      return;
    }

    // Build URL search params using selected dynamic state values
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    params.set('checkIn', checkIn);
    params.set('checkOut', checkOut);
    params.set('guests', guests);

    navigate(`/hotels?${params.toString()}`);
  };

  // Build Calendar Grid days for viewMonth
  const generateCalendarDays = () => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Sunday
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    // Blank filler cells before 1st day of month
    for (let i = 0; i < firstDayIndex; i++) {
      days.push({ blank: true, key: `blank-${i}` });
    }
    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, month, day);
      const dateStr = format(dateObj, 'yyyy-MM-dd');
      days.push({ blank: false, dateObj, dateStr, day, key: `day-${day}` });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  const popularDestinations = [
    'Goa',
    'Manali',
    'Kashmir',
    'Kerala',
    'Jaipur',
    'Leh Ladakh',
    'Udaipur',
    'Amritsar',
    'Shimla',
    'Rishikesh',
    'Dharamshala',
    'Ooty',
    'Chandigarh',
    'Varanasi',
    'Agra',
    'Mumbai',
    'Delhi',
  ];

  return (
    <div
      ref={searchBarRef}
      className={`w-full bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-borderLight p-4 sm:p-5 transition-all relative z-30 ${
        compact ? 'max-w-4xl mx-auto' : 'max-w-5xl mx-auto'
      }`}
    >
      {/* 1. Top Navigation Row: Tabs */}
      <div className="flex items-center space-x-2 pb-3.5 mb-3.5 border-b border-gray-100 overflow-x-auto scrollbar-none">
        <button
          type="button"
          onClick={() => {
            setActiveTab('hotels');
            setValidationError('');
          }}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === 'hotels'
              ? 'bg-stone-900 text-white font-bold shadow-sm'
              : 'text-content-secondary hover:text-content-primary hover:bg-surface'
          }`}
        >
          <Hotel className="w-4 h-4 text-brand-gold flex-shrink-0" />
          <span>Hotels</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('destinations');
            setValidationError('');
          }}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === 'destinations'
              ? 'bg-stone-900 text-white font-bold shadow-sm'
              : 'text-content-secondary hover:text-content-primary hover:bg-surface'
          }`}
        >
          <Compass className="w-4 h-4 text-brand-gold flex-shrink-0" />
          <span>Destinations</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('experiences');
            setValidationError('');
          }}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === 'experiences'
              ? 'bg-stone-900 text-white font-bold shadow-sm'
              : 'text-content-secondary hover:text-content-primary hover:bg-surface'
          }`}
        >
          <Sparkles className="w-4 h-4 text-brand-gold flex-shrink-0" />
          <span>Experiences</span>
        </button>
      </div>

      {/* 2. Bottom Search Controls Row */}
      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3 items-center"
      >
        {/* Where to? (4 columns) */}
        <div className="lg:col-span-4 relative h-[56px] flex items-center px-3.5 sm:px-4 rounded-xl bg-surface hover:bg-white border border-borderLight focus-within:border-brand-gold focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-gold-light transition-all">
          <MapPin className="w-4 h-4 text-brand-gold mr-2.5 flex-shrink-0" />
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <span className="text-[10px] uppercase font-bold text-content-secondary tracking-wider leading-none mb-0.5">
              Where to?
            </span>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where are you going?"
              className="w-full bg-transparent text-xs sm:text-sm font-bold text-content-primary focus:outline-none placeholder-content-muted truncate leading-tight"
              list="search-popular-destinations"
            />
            <datalist id="search-popular-destinations">
              {popularDestinations.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Check In Field (2 columns) */}
        <div
          className={`lg:col-span-2 relative ${openPicker === 'checkIn' ? 'z-[9999]' : 'z-20'}`}
          style={{ zIndex: openPicker === 'checkIn' ? 9999 : 20 }}
        >
          <button
            type="button"
            onClick={() => handleOpenCalendar('checkIn')}
            className={`w-full h-[56px] flex items-center px-3.5 sm:px-4 rounded-xl border transition-all text-left cursor-pointer ${
              openPicker === 'checkIn'
                ? 'border-brand-gold bg-white ring-2 ring-brand-gold-light shadow-sm'
                : 'bg-surface hover:bg-white border-borderLight'
            }`}
          >
            <Calendar className="w-4 h-4 text-brand-gold mr-2.5 flex-shrink-0" />
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <span className="text-[10px] uppercase font-bold text-content-secondary tracking-wider leading-none mb-0.5">
                Check in
              </span>
              <span
                className={`text-xs sm:text-sm font-bold truncate leading-tight ${
                  checkIn ? 'text-content-primary' : 'text-content-muted'
                }`}
              >
                {formatDateDisplay(checkIn)}
              </span>
            </div>
          </button>

          {/* CHECK-IN CALENDAR POPOVER (Full Visible Popup, z-index 9999) */}
          {openPicker === 'checkIn' && (
            <div
              style={{ zIndex: 9999 }}
              className="absolute top-full mt-2.5 left-0 z-[9999] bg-white rounded-2xl shadow-2xl border border-stone-200 p-4 sm:p-5 w-[320px] sm:w-[350px] animate-fadeIn select-none ring-1 ring-black/5"
            >
              {/* Calendar Header with Month/Year and Next/Prev Controls */}
              <div className="flex items-center justify-between pb-3.5 mb-2.5 border-b border-stone-100">
                <div className="flex items-center space-x-2">
                  <span className="text-sm sm:text-base font-extrabold text-stone-900 tracking-tight">
                    {format(viewMonth, 'MMMM yyyy')}
                  </span>
                  <span className="text-[10px] font-bold text-brand-gold bg-amber-50 px-2 py-0.5 rounded-full border border-brand-gold/30 uppercase tracking-wider">
                    Check In
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={isCurrentMonthView}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-stone-950 hover:bg-stone-100 disabled:opacity-20 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    title="Previous month"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-stone-950 hover:bg-stone-100 transition-colors cursor-pointer"
                    title="Next month"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Day of Week Labels */}
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                  <span key={d} className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                    {d}
                  </span>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {calendarDays.map((item) => {
                  if (item.blank) {
                    return <div key={item.key} className="h-9 w-9" />;
                  }

                  const isPast = isBefore(startOfDay(item.dateObj), today);
                  const isSelected = checkIn === item.dateStr;
                  const isInRange =
                    checkIn &&
                    checkOut &&
                    isAfter(item.dateObj, parseISO(checkIn)) &&
                    isBefore(item.dateObj, parseISO(checkOut));

                  return (
                    <button
                      key={item.key}
                      type="button"
                      disabled={isPast}
                      onClick={() => handleSelectDate(item.dateObj, 'checkIn')}
                      className={`h-9 w-9 mx-auto rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
                        isPast
                          ? 'text-stone-300 cursor-not-allowed bg-transparent'
                          : isSelected
                          ? 'bg-stone-900 text-brand-gold font-black shadow-md ring-2 ring-brand-gold/60 scale-105'
                          : isInRange
                          ? 'bg-amber-50 text-stone-900 font-bold'
                          : 'text-stone-800 hover:bg-stone-100 hover:text-brand-gold active:scale-95'
                      }`}
                    >
                      {item.day}
                    </button>
                  );
                })}
              </div>

              {/* Quick Presets */}
              <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleSelectDate(today, 'checkIn')}
                    className="px-3 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold transition-colors cursor-pointer"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectDate(addDays(today, 1), 'checkIn')}
                    className="px-3 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold transition-colors cursor-pointer"
                  >
                    Tomorrow
                  </button>
                </div>
                {checkIn && (
                  <button
                    type="button"
                    onClick={() => {
                      setCheckIn('');
                      setOpenPicker(null);
                    }}
                    className="text-stone-500 hover:text-dangerRed font-bold transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Check Out Field (2 columns) */}
        <div
          className={`lg:col-span-2 relative ${openPicker === 'checkOut' ? 'z-[9999]' : 'z-20'}`}
          style={{ zIndex: openPicker === 'checkOut' ? 9999 : 20 }}
        >
          <button
            type="button"
            onClick={() => handleOpenCalendar('checkOut')}
            className={`w-full h-[56px] flex items-center px-3.5 sm:px-4 rounded-xl border transition-all text-left cursor-pointer ${
              openPicker === 'checkOut'
                ? 'border-brand-gold bg-white ring-2 ring-brand-gold-light shadow-sm'
                : 'bg-surface hover:bg-white border-borderLight'
            }`}
          >
            <Calendar className="w-4 h-4 text-brand-gold mr-2.5 flex-shrink-0" />
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <span className="text-[10px] uppercase font-bold text-content-secondary tracking-wider leading-none mb-0.5">
                Check out
              </span>
              <span
                className={`text-xs sm:text-sm font-bold truncate leading-tight ${
                  checkOut ? 'text-content-primary' : 'text-content-muted'
                }`}
              >
                {formatDateDisplay(checkOut)}
              </span>
            </div>
          </button>

          {/* CHECK-OUT CALENDAR POPOVER (Full Visible Popup, z-index 9999) */}
          {openPicker === 'checkOut' && (
            <div
              style={{ zIndex: 9999 }}
              className="absolute top-full mt-2.5 left-0 sm:left-auto sm:right-0 z-[9999] bg-white rounded-2xl shadow-2xl border border-stone-200 p-4 sm:p-5 w-[320px] sm:w-[350px] animate-fadeIn select-none ring-1 ring-black/5"
            >
              {/* Calendar Header with Month/Year and Next/Prev Controls */}
              <div className="flex items-center justify-between pb-3.5 mb-2.5 border-b border-stone-100">
                <div className="flex items-center space-x-2">
                  <span className="text-sm sm:text-base font-extrabold text-stone-900 tracking-tight">
                    {format(viewMonth, 'MMMM yyyy')}
                  </span>
                  <span className="text-[10px] font-bold text-brand-gold bg-amber-50 px-2 py-0.5 rounded-full border border-brand-gold/30 uppercase tracking-wider">
                    Check Out
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={isCurrentMonthView}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-stone-950 hover:bg-stone-100 disabled:opacity-20 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    title="Previous month"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-stone-950 hover:bg-stone-100 transition-colors cursor-pointer"
                    title="Next month"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Day of Week Labels */}
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                  <span key={d} className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                    {d}
                  </span>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {calendarDays.map((item) => {
                  if (item.blank) {
                    return <div key={item.key} className="h-9 w-9" />;
                  }

                  const checkInDateObj = checkIn ? startOfDay(parseISO(checkIn)) : today;
                  // Checkout cannot be before today, and cannot be on/before checkIn
                  const isPast = isBefore(startOfDay(item.dateObj), today);
                  const isBeforeCheckIn =
                    isBefore(startOfDay(item.dateObj), checkInDateObj) ||
                    isEqual(startOfDay(item.dateObj), checkInDateObj);
                  const isDisabled = isPast || isBeforeCheckIn;

                  const isSelected = checkOut === item.dateStr;
                  const isInRange =
                    checkIn &&
                    checkOut &&
                    isAfter(item.dateObj, parseISO(checkIn)) &&
                    isBefore(item.dateObj, parseISO(checkOut));

                  return (
                    <button
                      key={item.key}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleSelectDate(item.dateObj, 'checkOut')}
                      className={`h-9 w-9 mx-auto rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
                        isDisabled
                          ? 'text-stone-300 cursor-not-allowed bg-transparent'
                          : isSelected
                          ? 'bg-stone-900 text-brand-gold font-black shadow-md ring-2 ring-brand-gold/60 scale-105'
                          : isInRange
                          ? 'bg-amber-50 text-stone-900 font-bold'
                          : 'text-stone-800 hover:bg-stone-100 hover:text-brand-gold active:scale-95'
                      }`}
                    >
                      {item.day}
                    </button>
                  );
                })}
              </div>

              {/* Quick Presets for Checkout */}
              <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                {checkIn && (
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleSelectDate(addDays(parseISO(checkIn), 2), 'checkOut')}
                      className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold transition-colors cursor-pointer"
                    >
                      +2 Days
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectDate(addDays(parseISO(checkIn), 3), 'checkOut')}
                      className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold transition-colors cursor-pointer"
                    >
                      +3 Days
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectDate(addDays(parseISO(checkIn), 7), 'checkOut')}
                      className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-900 font-bold transition-colors cursor-pointer"
                    >
                      +1 Week
                    </button>
                  </div>
                )}
                {checkOut && (
                  <button
                    type="button"
                    onClick={() => {
                      setCheckOut('');
                      setOpenPicker(null);
                    }}
                    className="text-stone-500 hover:text-dangerRed font-bold transition-colors cursor-pointer ml-auto"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Guests Field (2 columns) */}
        <div
          className={`lg:col-span-2 relative ${openPicker === 'guests' ? 'z-[9999]' : 'z-20'}`}
          style={{ zIndex: openPicker === 'guests' ? 9999 : 20 }}
        >
          <button
            type="button"
            onClick={() => {
              setValidationError('');
              setOpenPicker(openPicker === 'guests' ? null : 'guests');
            }}
            className={`w-full h-[56px] flex items-center px-3.5 sm:px-4 rounded-xl border transition-all text-left cursor-pointer ${
              openPicker === 'guests'
                ? 'border-brand-gold bg-white ring-2 ring-brand-gold-light shadow-sm'
                : 'bg-surface hover:bg-white border-borderLight'
            }`}
          >
            <Users className="w-4 h-4 text-brand-gold mr-2.5 flex-shrink-0" />
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <span className="text-[10px] uppercase font-bold text-content-secondary tracking-wider leading-none mb-0.5">
                Guests
              </span>
              <span className="text-xs sm:text-sm font-bold text-content-primary truncate leading-tight">
                {guests} {guests === 1 ? 'Guest' : 'Guests'}
              </span>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-content-secondary ml-1 flex-shrink-0 transition-transform duration-200 ${
                openPicker === 'guests' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* GUEST SELECTOR POPOVER */}
          {openPicker === 'guests' && (
            <div
              style={{ zIndex: 9999 }}
              className="absolute top-full mt-2.5 right-0 z-[9999] bg-white rounded-2xl shadow-2xl border border-stone-200 p-4 sm:p-5 w-64 sm:w-72 animate-fadeIn space-y-4 select-none ring-1 ring-black/5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-stone-900">Number of Guests</p>
                  <p className="text-[11px] text-stone-400">Ages 13 or above</p>
                </div>
                {/* Counter Stepper */}
                <div className="flex items-center space-x-2.5">
                  <button
                    type="button"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    disabled={guests <= 1}
                    className="w-8 h-8 rounded-xl border border-stone-300 hover:border-brand-gold bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-sm font-bold text-stone-800 disabled:opacity-25 disabled:cursor-not-allowed transition-all cursor-pointer"
                    aria-label="Decrease guests"
                  >
                    −
                  </button>
                  <span className="text-sm font-extrabold text-stone-900 w-5 text-center">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests(Math.min(10, guests + 1))}
                    disabled={guests >= 10}
                    className="w-8 h-8 rounded-xl border border-stone-300 hover:border-brand-gold bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-sm font-bold text-stone-800 disabled:opacity-25 disabled:cursor-not-allowed transition-all cursor-pointer"
                    aria-label="Increase guests"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-stone-100">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setGuests(num)}
                    className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      guests === num
                        ? 'bg-stone-900 text-brand-gold shadow-2xs font-extrabold'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </button>
                ))}
              </div>

              {/* Apply / Close button */}
              <button
                type="button"
                onClick={() => setOpenPicker(null)}
                className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-brand-gold font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          )}
        </div>

        {/* Search CTA Button (2 columns) */}
        <div className="lg:col-span-2 flex items-center">
          <button
            type="submit"
            className="w-full h-[56px] px-5 bg-stone-900 hover:bg-stone-800 active:scale-[0.98] text-white font-bold rounded-xl shadow-md flex items-center justify-center space-x-2 transition-all border border-stone-800 cursor-pointer"
            title="Search stays"
          >
            <Search className="w-4 h-4 text-brand-gold flex-shrink-0" />
            <span className="text-xs sm:text-sm font-bold tracking-wide">Search</span>
          </button>
        </div>
      </form>

      {/* Inline Validation Alert */}
      {validationError && (
        <div className="mt-3 flex items-center space-x-2 text-xs font-bold text-dangerRed bg-rose-50 border border-rose-200 px-3.5 py-2 rounded-xl animate-fadeIn">
          <AlertCircle className="w-4 h-4 flex-shrink-0 text-dangerRed" />
          <span>{validationError}</span>
          <button
            type="button"
            onClick={() => setValidationError('')}
            className="ml-auto text-rose-400 hover:text-rose-700 p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
