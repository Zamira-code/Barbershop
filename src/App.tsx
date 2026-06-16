import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Calendar, MapPin, Sparkles, Clock, ArrowDown, User as UserIcon, Check } from 'lucide-react';

import { User, Booking, BarberService, Barber } from './types';
import { SERVICES, BARBERS } from './data';

import Navbar from './components/Navbar';
import ServicesList from './components/ServicesList';
import Masters from './components/Masters';
import BookingWizard from './components/BookingWizard';
import Cabinet from './components/Cabinet';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import stylishBarberImg from './assets/images/stylish_barber_1781348502170.jpg';

// Local storage key names
const USER_KEY = 'tokmok_barber_user';
const BOOKINGS_KEY = 'tokmok_barber_bookings';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [initialService, setInitialService] = useState<BarberService | null>(null);
  const [initialBarber, setInitialBarber] = useState<Barber | null>(null);

  // Load state on startup
  useEffect(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    const savedBookings = localStorage.getItem(BOOKINGS_KEY);

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      // Seed default active/completed bookings if empty, to populate the personal account history beautifully!
      const defaultBookings: Booking[] = [
        {
          id: 'b-seed-1',
          userId: 'u-default',
          userName: 'Азамат О.',
          userPhone: '+996 (700) 12-34-56',
          userEmail: 'orozbaev@gmail.com',
          barberId: 'b1',
          barberName: 'Адиль «The Sharp»',
          services: [SERVICES[0]], // Мужская Стрижка
          totalPrice: SERVICES[0].price,
          date: '2026-05-15',
          timeSlot: '14:00',
          status: 'completed',
        },
        {
          id: 'b-seed-2',
          userId: 'u-default',
          userName: 'Азамат О.',
          userPhone: '+996 (700) 12-34-56',
          userEmail: 'orozbaev@gmail.com',
          barberId: 'b2',
          barberName: 'Арсен «Fade Master»',
          services: [SERVICES[1]], // Моделирование бороды
          totalPrice: SERVICES[1].price,
          date: '2026-06-02',
          timeSlot: '11:00',
          status: 'completed',
        },
        {
          id: 'b-seed-3',
          userId: 'u-default',
          userName: 'Азамат О.',
          userPhone: '+996 (700) 12-34-56',
          userEmail: 'orozbaev@gmail.com',
          barberId: 'b3',
          barberName: 'Расул «Scissorhand»',
          services: [SERVICES[2]], // Комплекс ТОКМОК VIP
          totalPrice: SERVICES[2].price,
          date: '2026-06-25',
          timeSlot: '18:00',
          status: 'active',
        },
      ];
      setBookings(defaultBookings);
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(defaultBookings));
    }
  }, []);

  // Save current user state helpers
  const handleLogin = (user: User) => {
    // If logging in with the default seeded phone, restore seeded user to let them see prefilled stamps and active booking history
    let finalUser = user;
    if (user.phone === '+996 (700) 12-34-56' || user.phone === '700123456') {
      finalUser = {
        id: 'u-default',
        name: 'Азамат О.',
        phone: '+996 (700) 12-34-56',
        email: 'orozbaev@gmail.com',
        stampsEarned: 3,
        totalVisits: 3,
      };
    }
    setCurrentUser(finalUser);
    localStorage.setItem(USER_KEY, JSON.stringify(finalUser));

    // Align existing guest bookings to user ID
    const updatedBookings = bookings.map((b) => {
      if (b.userId === 'guest') {
        return { ...b, userId: finalUser.id, userName: finalUser.name, userPhone: finalUser.phone };
      }
      return b;
    });
    setBookings(updatedBookings);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem(USER_KEY);
  };

  // Create new booking appointment
  const handleBookingComplete = (newBooking: Booking) => {
    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));

    // Update user visits count and loyalty stamps
    if (currentUser) {
      const nextStamps = currentUser.stampsEarned >= 6 ? 1 : currentUser.stampsEarned + 1;
      const updatedUser = {
        ...currentUser,
        stampsEarned: nextStamps,
        totalVisits: currentUser.totalVisits + 1,
      };
      setCurrentUser(updatedUser);
      localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
    }
  };

  // Cancel upcoming appointment
  const handleCancelBooking = (bookingId: string) => {
    const updatedBookings = bookings.map((b) => {
      if (b.id === bookingId) {
        return { ...b, status: 'cancelled' as const };
      }
      return b;
    });
    setBookings(updatedBookings);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updatedBookings));

    // Refund loyalty stamp if cancelled
    if (currentUser && currentUser.stampsEarned > 0) {
      const updatedUser = {
        ...currentUser,
        stampsEarned: currentUser.stampsEarned - 1,
      };
      setCurrentUser(updatedUser);
      localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
    }
  };

  // Preference details modification
  const handleUpdatePreferences = (updatedUserPrefs: Partial<User>) => {
    if (currentUser) {
      const updated = { ...currentUser, ...updatedUserPrefs };
      setCurrentUser(updated);
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
    }
  };

  // Core navigation scrolling trigger
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Interactive flow selection overrides
  const handleSelectServiceQuick = (service: BarberService) => {
    setInitialService(service);
    scrollToSection('booking-section');
  };

  const handleSelectBarberQuick = (barber: Barber) => {
    setInitialBarber(barber);
    scrollToSection('booking-section');
  };

  return (
    <div className="bg-neutral-950 min-h-screen text-white font-sans antialiased selection:bg-amber-500 selection:text-black relative overflow-x-hidden modern-grain">
      
      {/* Global premium background enhancement grids & glows */}
      <div className="absolute inset-0 bg-[#070707] bg-[radial-gradient(#151515_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />
      <div className="absolute top-0 left-1/4 w-[50%] h-[600px] bg-[radial-gradient(circle_at_top,rgba(212,163,89,0.06)_0%,transparent_70%)] pointer-events-none z-0" />
      <div className="absolute top-[30%] right-10 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(212,163,89,0.03)_0%,transparent_60%)] pointer-events-none z-0" />

      {/* Navigation Layer */}
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenCabinet={() => scrollToSection('cabinet-section')}
        onOpenBooking={() => {
          setInitialBarber(null);
          setInitialService(null);
          scrollToSection('booking-section');
        }}
        scrollToSection={scrollToSection}
      />

      {/* 1. HERO HOME SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden border-b border-amber-500/10 bg-transparent">
        {/* Subtle geometric background styling */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none z-10" />
        
        {/* Elegant modern warm visual lighting instead of barber stripes */}
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-white/[0.015] to-transparent pointer-events-none z-0" />
        <div className="absolute left-0 bottom-0 w-1/4 h-1/2 bg-gradient-to-r from-white/[0.015] to-transparent pointer-events-none z-0" />

        {/* Decorative graphic patterns */}
        <div className="absolute left-10 top-1/3 w-[500px] h-[500px] bg-amber-500/[0.01] rounded-full filter blur-[120px] pointer-events-none select-none" />
        <div className="absolute right-10 bottom-1/4 w-[400px] h-[400px] bg-amber-500/[0.02] rounded-full filter blur-[100px] pointer-events-none select-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 py-20 w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            
            {/* Left Column: Copy & Actions */}
            <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
              {/* Quick Info Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2.5 px-4 py-2 bg-neutral-950 border border-amber-500/25 self-start rounded-none"
              >
                <MapPin className="h-4 w-4 text-amber-500" />
                <span className="text-[10px] font-mono font-bold tracking-[0.15em] text-amber-500 uppercase">
                  ТОКМОК • РАЙОН АВТОВОКЗАЛА
                </span>
              </motion.div>

              {/* Epic Heading Display */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="space-y-6"
              >
                <span className="inline-block px-4 py-1.5 border border-amber-500/20 text-[10px] uppercase tracking-[0.25em] text-amber-500/70 bg-amber-500/[0.04] font-bold mb-2">
                  Premium Grooming Club
                </span>
                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter uppercase italic text-white">
                  Tokmok <br /> 
                  <span className="text-stroke-gold text-transparent block mt-1">
                    Barber Club
                  </span>
                </h1>
                
                <p className="text-white/75 text-sm sm:text-base max-w-xl leading-relaxed pt-2 font-light">
                  Первоклассный английский барбершоп в районе Автовокзала Токмока. Мы не просто стрижем — мы воссоздаем традиции классического бритья, безупречный стиль и непринужденную мужскую атмосферу.
                </p>
              </motion.div>

              {/* Action Call buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-4 max-w-md"
              >
                <button
                  onClick={() => scrollToSection('booking-section')}
                  className="w-full sm:w-1/2 px-8 py-4 bg-amber-500 text-black font-sans font-black text-xs tracking-[0.2em] uppercase rounded-none hover:bg-amber-400 transition-all duration-300 pointer-events-auto cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                  id="hero-book-now"
                >
                  Записаться
                </button>
                
                <button
                  onClick={() => scrollToSection('cabinet-section')}
                  className="w-full sm:w-1/2 px-8 py-4 bg-transparent border border-amber-500/25 text-white font-sans font-black text-xs tracking-[0.2em] uppercase rounded-none hover:bg-amber-500/5 hover:border-amber-500 transition-all duration-300 pointer-events-auto cursor-pointer"
                  id="hero-open-cabinet"
                >
                  Мой Кабинет
                </button>
              </motion.div>
            </div>

            {/* Right Column: Premium Barbershop Photography Grid */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="relative aspect-video sm:aspect-square lg:aspect-[4/5] bg-neutral-900 border border-amber-500/20 p-3 shadow-[0_0_30px_rgba(212,175,55,0.06)]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-10 pointer-events-none" />
                <img
                  src={stylishBarberImg}
                  alt="Tokmok Barber Shop Premium Atmosphere"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000 select-none z-0"
                />
                
                {/* Premium floating text tag */}
                <div className="absolute bottom-6 left-6 z-20 bg-neutral-950/90 backdrop-blur-md px-4 py-3 border border-amber-500/15 text-left shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                  <span className="text-[9px] uppercase tracking-widest text-amber-500/60 block font-mono">Атмосфера</span>
                  <span className="text-xs uppercase font-black text-white">Район Автовокзала</span>
                </div>
              </motion.div>
            </div>

          </div>

          {/* Interactive Quick Stats Ribbon */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-24 p-6 bg-neutral-900/60 border border-amber-500/15 rounded-none backdrop-blur-md text-left z-20 relative shadow-[0_0_20px_rgba(212,175,55,0.04)]"
          >
            <div className="text-center lg:text-left space-y-1">
              <span className="block text-2xl font-black font-mono text-amber-500">4.95 ★</span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-[#F3E5AB]/60">Рейтинг клиентов</span>
            </div>
            
            <div className="text-center lg:text-left space-y-1 border-l border-amber-500/10 pl-4">
              <span className="block text-2xl font-black font-mono text-amber-500">10:00-21:00</span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-[#F3E5AB]/60">Время работы ежедневно</span>
            </div>

            <div className="text-center lg:text-left space-y-1 border-l border-amber-500/10 pl-4">
              <span className="block text-2xl font-black font-mono text-amber-500">6+ ЛЕТ</span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-[#F3E5AB]/60">Опыта у мастеров</span>
            </div>

            <div className="text-center lg:text-left space-y-1 border-l border-amber-500/10 pl-4">
              <span className="block text-2xl font-black font-mono text-amber-500">1 FREE</span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-[#F3E5AB]/60">Каждая 6-я стрижка</span>
            </div>
          </motion.div>

          {/* Animated bouncy Arrow indicator */}
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => scrollToSection('services')}
              className="p-3 bg-neutral-900/60 border border-amber-500/15 text-amber-500 hover:text-amber-400 hover:border-amber-500 rounded-none animate-bounce transition-all group cursor-pointer"
              title="Листать вниз"
              id="hero-scroll-indicator"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 2. SERVICES CATALOGUE SECTION */}
      <ServicesList onSelectService={handleSelectServiceQuick} />

      {/* 3. MASTERS BARBERS TEAM SECTION */}
      <Masters onSelectBarber={handleSelectBarberQuick} />

      {/* 4. ONLINE BOOKING STEPPER WIZARD */}
      <BookingWizard
        currentUser={currentUser}
        onBookingComplete={handleBookingComplete}
        initialSelectedService={initialService}
        initialSelectedBarber={initialBarber}
        onCloseWizard={() => {
          setInitialService(null);
          setInitialBarber(null);
          scrollToSection('hero');
        }}
      />

      {/* 5. CLIENT PERSONAL CABINET DASHBOARD */}
      <Cabinet
        currentUser={currentUser}
        bookings={bookings}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onCancelBooking={handleCancelBooking}
        onUpdatePreferences={handleUpdatePreferences}
      />

      {/* 6. REAL TESTIMONIALS FEEDBACK */}
      <Reviews currentUser={currentUser} onOpenCabinet={() => scrollToSection('cabinet-section')} />

      {/* 7. FOOTER CONTACTS & STREET LOCATION SCHEMATIC */}
      <Footer />

    </div>
  );
}
