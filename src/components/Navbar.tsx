import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, User, Menu, X, LogOut, Calendar } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  currentUser: UserType | null;
  onLogout: () => void;
  onOpenCabinet: () => void;
  onOpenBooking: () => void;
  scrollToSection: (id: string) => void;
}

export default function Navbar({
  currentUser,
  onLogout,
  onOpenCabinet,
  onOpenBooking,
  scrollToSection,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Услуги', id: 'services' },
    { name: 'Мастера', id: 'barbers' },
    { name: 'Отзывы', id: 'reviews' },
    { name: 'Контакты', id: 'contacts' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-neutral-950/95 backdrop-blur-md border-b border-amber-500/10">
      {/* Premium thin gold/amber light bar on top */}
      <div className="h-0.5 w-full bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 opacity-90 shadow-[0_1px_10px_rgba(212,175,55,0.4)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center space-x-3 cursor-pointer group"
            id="nav-logo"
          >
            <div className="p-2.5 bg-neutral-900 border border-amber-500/20 rounded-none group-hover:border-amber-500 transition-all duration-300">
              <Scissors className="h-5 w-5 text-amber-500 rotate-90" />
            </div>
            <div>
              <span className="font-sans font-black text-xl tracking-widest text-white block uppercase group-hover:text-amber-500 transition-colors">
                Tokmok
              </span>
              <span className="text-[9px] tracking-[0.3em] font-mono text-amber-500 uppercase block -mt-1 font-bold">
                Barber Club
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-white/70 hover:text-amber-500 transition-colors text-xs font-bold tracking-[0.15em] uppercase pointer-events-auto cursor-pointer"
                id={`nav-item-${item.id}`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onOpenBooking}
              className="flex items-center space-x-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-sans font-black text-xs tracking-widest uppercase rounded-none transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_20px_rgba(212,175,55,0.45)] cursor-pointer"
              id="desktop-book-btn"
            >
              <Calendar className="h-4 w-4" />
              <span>Записаться</span>
            </button>

            {currentUser ? (
              <div className="flex items-center space-x-3 bg-neutral-950 border border-amber-500/20 rounded-none pl-4 pr-2 py-1.5">
                <button
                  onClick={onOpenCabinet}
                  className="text-white hover:text-amber-500 text-xs font-bold tracking-widest uppercase flex items-center space-x-2 transition-colors cursor-pointer"
                  id="nav-cabinet-btn"
                >
                  <User className="h-4 w-4 text-amber-500/80" />
                  <span className="max-w-[120px] truncate">{currentUser.name}</span>
                </button>
                <button
                  onClick={onLogout}
                  className="p-1.5 hover:bg-neutral-900 rounded-none text-neutral-500 hover:text-red-400 transition-all cursor-pointer"
                  title="Выйти"
                  id="nav-logout-btn"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenCabinet}
                className="flex items-center space-x-2 border border-amber-500/20 hover:border-amber-500 hover:bg-amber-500/5 text-white hover:text-amber-500 px-5 py-3 rounded-none text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
                id="nav-login-btn"
              >
                <User className="h-4 w-4 text-amber-500" />
                <span>Войти</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={onOpenBooking}
              className="p-2.5 bg-white text-black rounded-none"
              id="mobile-quick-book-btn"
            >
              <Calendar className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-400 hover:text-white rounded-none border border-white/15 hover:bg-neutral-900 transition-colors"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-neutral-950 border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-sm font-bold uppercase tracking-wider text-neutral-300 hover:text-white hover:bg-neutral-900 rounded-none transition-all"
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.name}
                </button>
              ))}

              <div className="h-px bg-white/10 my-4" />

              {currentUser ? (
                <div className="space-y-2">
                  <div className="px-3 py-1.5 flex items-center justify-between text-neutral-450 text-xs">
                    <span className="font-bold text-white uppercase tracking-wider truncate max-w-[180px]">Кабинет: {currentUser.name}</span>
                    <span className="text-xs text-white font-mono font-bold">STAMPS: {currentUser.stampsEarned}/6</span>
                  </div>
                  <button
                    onClick={() => {
                      onOpenCabinet();
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center justify-center space-x-2 bg-white text-black py-3 rounded-none text-xs font-black tracking-widest uppercase transition-all"
                    id="mobile-cabinet-btn"
                  >
                    <User className="h-4 w-4" />
                    <span>Личный кабинет</span>
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center justify-center space-x-2 text-neutral-400 hover:text-red-400 py-2.5 rounded-none text-xs font-bold tracking-wider uppercase transition-all"
                    id="mobile-logout-btn"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Выйти из аккаунта</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onOpenCabinet();
                    setIsOpen(false);
                  }}
                  className="flex w-full items-center justify-center space-x-2 bg-neutral-900 hover:bg-neutral-800 border border-white/20 text-white py-3 rounded-none text-xs font-bold tracking-widest uppercase transition-all"
                  id="mobile-login-btn"
                >
                  <User className="h-4 w-4 text-white" />
                  <span>Войти в кабинет</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
