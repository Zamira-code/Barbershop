import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Booking } from '../types';
import { 
  User as UserIcon, Calendar, Clock, LogOut, ShieldAlert, BadgeCheck, 
  CalendarMinus, Settings2, Trash2, KeyRound, Smartphone, Coffee, Compass
} from 'lucide-react';

interface CabinetProps {
  currentUser: User | null;
  bookings: Booking[];
  onLogin: (user: User) => void;
  onLogout: () => void;
  onCancelBooking: (bookingId: string) => void;
  onUpdatePreferences: (updatedUser: Partial<User> & { favDrink?: string; chatTopic?: string }) => void;
}

export default function Cabinet({
  currentUser,
  bookings,
  onLogin,
  onLogout,
  onCancelBooking,
  onUpdatePreferences,
}: CabinetProps) {
  // Auth Form State
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [authError, setAuthError] = useState('');

  // Client Details panel state
  const [userFavDrink, setUserFavDrink] = useState('Кофе Американо');
  const [userChatTopic, setUserChatTopic] = useState('Тихий сеанс (без бесед)');
  const [isSavedMsg, setIsSavedMsg] = useState(false);

  // Authentication trigger
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!phone.trim()) {
      setAuthError('Укажите номер телефона!');
      return;
    }

    if (isRegistering && !name.trim()) {
      setAuthError('Укажите ваше имя для регистрации!');
      return;
    }

    // Creating mock profile
    const newUser: User = {
      id: `u-${Date.now()}`,
      name: isRegistering ? name : 'Постоянный Гость',
      phone: phone,
      email: email || undefined,
      stampsEarned: isRegistering ? 1 : 4, // default 4 stamps for pre-made login, 1 for brand new signups
      totalVisits: isRegistering ? 1 : 4,
    };

    onLogin(newUser);
  };

  const upcomingBookings = bookings.filter((b) => b.status === 'active');
  const pastBookings = bookings.filter((b) => b.status === 'completed' || b.status === 'cancelled');

  const handleSavePref = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePreferences({ name: currentUser?.name, stampsEarned: currentUser?.stampsEarned, favDrink: userFavDrink, chatTopic: userChatTopic } as any);
    setIsSavedMsg(true);
    setTimeout(() => setIsSavedMsg(false), 3000);
  };

  return (
    <section id="cabinet-section" className="py-24 bg-neutral-950 border-b border-amber-500/10 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {!currentUser ? (
          /* Login/Register Panel */
          <div className="max-w-md mx-auto bg-neutral-900/40 backdrop-blur-md border border-amber-500/15 rounded-none p-8 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/[0.02] pointer-events-none" />

            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex p-3 bg-neutral-950 border border-amber-500/20 rounded-none text-amber-500 mb-3 shadow-[0_0_10px_rgba(212,175,55,0.1)]">
                <KeyRound className="h-6 w-6 text-amber-500" />
              </div>
              <h2 className="text-2xl font-black text-white uppercase tracking-wider">
                {isRegistering ? 'Регистрация' : 'Вход в Кабинет'}
              </h2>
              <p className="text-white/60 text-xs mt-1 font-light">
                {isRegistering 
                  ? 'Зарегистрируйтесь, чтобы копить бесплатные стрижки' 
                  : 'Войдите по номеру телефона для просмотра записей'}
              </p>
            </div>

            {authError && (
              <div className="mb-4 p-3 bg-red-950/40 border border-red-900/50 text-red-400 text-xs rounded-none flex items-center space-x-2">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4" id="auth-form">
              {isRegistering && (
                <div>
                  <label className="block text-xs font-mono text-amber-500/70 uppercase mb-1 font-bold">Имя</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Алексей"
                    className="w-full bg-neutral-950 border border-amber-500/15 focus:border-amber-500 text-white p-3 rounded-none outline-none text-sm focus:ring-0 focus:ring-neutral-950"
                    id="auth-name"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-mono text-amber-500/70 uppercase mb-1 font-bold">Номер Телефона</label>
                <div className="relative">
                  <Smartphone className="absolute left-3.5 top-3.5 h-4 w-4 text-amber-500/70" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+996 (700) 12-34-56"
                    className="w-full bg-neutral-950 border border-amber-500/15 focus:border-amber-500 text-white pl-10 pr-4 py-3 rounded-none outline-none text-sm font-mono focus:ring-0 focus:ring-neutral-950"
                    id="auth-phone"
                  />
                </div>
              </div>

              {isRegistering && (
                <div>
                  <label className="block text-xs font-mono text-amber-500/70 uppercase mb-1 font-bold">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@gmail.com"
                    className="w-full bg-neutral-950 border border-amber-500/15 focus:border-amber-500 text-white p-3 rounded-none outline-none text-sm focus:ring-0 focus:ring-neutral-950"
                    id="auth-email"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-black font-sans font-black text-xs uppercase tracking-widest rounded-none transition-all pointer-events-auto cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                id="auth-submit-btn"
              >
                {isRegistering ? 'Зарегистрироваться' : 'Продолжить'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setIsRegistering(!isRegistering)}
                  className="text-amber-500/70 hover:text-amber-500 text-xs font-medium underline cursor-pointer"
                  id="toggle-auth-mode-btn"
                >
                  {isRegistering ? 'Уже есть аккаунт? Войти' : 'Впервые у нас? Зарегистрироваться'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Logged In Dashboard Area */
          <div className="space-y-8">
            
            {/* Main Welcome Hero Badge */}
            <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-amber-500 text-black rounded-none text-2xl font-black">
                  {currentUser.name[0].toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">{currentUser.name}</h2>
                    <span className="p-0.5 bg-amber-500/10 text-amber-500 text-[10px] uppercase font-mono font-bold tracking-widest px-2 rounded-none border border-amber-500/30">
                      GUEST CLUB
                    </span>
                  </div>
                  <p className="text-white/50 text-xs mt-1 font-mono">{currentUser.phone}</p>
                </div>
              </div>

              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 border border-amber-500/20 hover:border-red-500/50 text-white/70 hover:text-red-400 rounded-none text-xs font-black uppercase tracking-widest transition-all cursor-pointer pointer-events-auto"
                id="dashboard-logout-btn"
              >
                <LogOut className="h-4 w-4" />
                <span>Выйти</span>
              </button>
            </div>

            {/* Grid Area: Stamp Loyalty Status + Active sessions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* STAMPS LOYALTY CARD */}
              <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white font-black uppercase tracking-wider text-sm">Карта Лояльности</h3>
                    <span className="text-xs text-amber-500 font-mono font-bold">Бонус 1:6</span>
                  </div>
                  <p className="text-white/60 text-xs leading-relaxed mb-6 font-light">
                    Каждая <strong className="text-amber-500">6-я стрижка в нашем барбершопе — абсолютно БЕСПЛАТНО</strong>. Мы ставим виртуальный штамп💈 за каждый визит.
                  </p>
                  
                  {/* Stamp Card Stamps Layout */}
                  <div className="grid grid-cols-6 gap-3">
                    {Array.from({ length: 6 }).map((_, i) => {
                      const stampId = i + 1;
                      const hasStamp = currentUser.stampsEarned >= stampId;
                      const isFreeStamp = stampId === 6;
                      
                      return (
                        <div
                          key={i}
                          className={`aspect-square rounded-none flex flex-col items-center justify-center border transition-all ${
                            hasStamp
                              ? 'bg-amber-500/15 border-amber-500 text-amber-500 shadow-[0_0_12px_rgba(212,175,55,0.25)]'
                              : isFreeStamp
                              ? 'bg-neutral-950 border-dashed border-amber-500/30 text-amber-500/40'
                              : 'bg-neutral-950 border-amber-500/10 text-neutral-700'
                          }`}
                          title={isFreeStamp ? 'Бесплатная Стрижка' : `Стрижка №${stampId}`}
                        >
                          {isFreeStamp ? (
                            <span className="text-lg font-bold">🎁</span>
                          ) : hasStamp ? (
                            <span className="text-xl">💈</span>
                          ) : (
                            <span className="text-xs font-mono font-bold">{stampId}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-amber-500/10 flex justify-between items-center text-xs">
                  <span className="text-white/40">Штампов накоплено:</span>
                  <span className="text-amber-500 font-black font-mono text-sm">{currentUser.stampsEarned} из 6</span>
                </div>
              </div>

              {/* ACTIVE BOOKINGS SESSIONS */}
              <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-white font-black uppercase tracking-wider text-sm mb-4">Предстоящие Записи</h3>
                  
                  {upcomingBookings.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="inline-flex p-3 bg-neutral-950 border border-amber-500/10 rounded-none mb-2">
                        <CalendarMinus className="h-5 w-5 text-amber-500/40" />
                      </div>
                      <p className="text-white/60 text-xs font-light">У вас нет активных бронирований.</p>
                      <button 
                        onClick={() => {
                          const wizardSection = document.getElementById('booking-section');
                          if (wizardSection) wizardSection.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-amber-500 font-bold underline mt-1.5 text-xs block mx-auto cursor-pointer"
                      >
                        Записаться прямо сейчас
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[190px] overflow-y-auto">
                      {upcomingBookings.map((b) => (
                        <div key={b.id} className="bg-neutral-950 border border-amber-500/10 rounded-none p-4 space-y-3" id={`usr-booking-${b.id}`}>
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[10px] text-amber-500/70 font-mono tracking-wider uppercase block font-semibold">
                                Мастер: {b.barberName}
                              </span>
                              <h4 className="text-white font-bold text-sm mt-0.5">
                                {b.services.map((s) => s.name).join(' + ')}
                              </h4>
                            </div>
                            <button
                              onClick={() => onCancelBooking(b.id)}
                              className="text-neutral-500 hover:text-red-400 transition-colors p-1 cursor-pointer"
                              title="Отменить бронирование"
                              id={`cancel-booking-${b.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="flex justify-between items-center pt-2 border-t border-amber-500/10 text-xs text-white/50">
                            <span className="flex items-center space-x-1 font-mono">
                              <Calendar className="h-3.5 w-3.5 text-amber-500/60" />
                              <span>{new Date(b.date).toLocaleDateString('ru-RU')}</span>
                            </span>
                            <span className="flex items-center space-x-1 font-mono">
                              <Clock className="h-3.5 w-3.5 text-amber-500/60" />
                              <span>{b.timeSlot}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-amber-500/10 text-[10px] text-amber-500/40 text-center uppercase tracking-widest font-mono font-bold">
                  ПОДДЕРЖКА КЛИЕНТОВ: +996 (700) 12-34-56
                </div>
              </div>

            </div>

            {/* Custom Preferences Configuration - Elegant Luxury Barber Option */}
            <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6">
              <div className="flex items-center space-x-2.5 mb-2">
                <Settings2 className="h-5 w-5 text-amber-500" />
                <h3 className="text-white font-black uppercase tracking-wider text-sm">Ваши предпочтения при визите</h3>
              </div>
              <p className="text-white/60 text-xs mb-6 font-light">
                Настройте свой идеальный визит. Наши мастера заранее ознакомятся с вашими пожеланиями, чтобы ваш визит сопутствовал максимальному комфорту.
              </p>

              <form onSubmit={handleSavePref} className="grid grid-cols-1 md:grid-cols-2 gap-6" id="preferences-form">
                <div>
                  <label className="block text-[11px] font-mono text-amber-500/70 uppercase mb-2 flex items-center space-x-2 font-bold">
                    <Coffee className="h-3.5 w-3.5 text-amber-500" />
                    <span>Любимый комплементарный напиток</span>
                  </label>
                  <select
                     value={userFavDrink}
                     onChange={(e) => setUserFavDrink(e.target.value)}
                     className="w-full bg-neutral-950 border border-amber-500/15 focus:border-amber-500 text-white p-3.5 rounded-none outline-none text-xs focus:ring-0"
                     id="pref-drink-select"
                  >
                    <option value="Кофе Американо">Кофе Американо</option>
                    <option value="Эспрессо">Эспрессо</option>
                    <option value="Капучино">Капучино</option>
                    <option value="Черный чай с лимоном">Черный чай с лимоном</option>
                    <option value="Зеленый чай с чабрецом">Зеленый чай с чабрецом</option>
                    <option value="Прохладный виски">Прохладный виски (строго 18+)</option>
                    <option value="Просто воду со льдом">Просто воду со льдом</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-amber-500/70 uppercase mb-2 flex items-center space-x-2 font-bold">
                    <Compass className="h-3.5 w-3.5 text-amber-500" />
                    <span>Формат общения во время стрижки</span>
                  </label>
                  <select
                    value={userChatTopic}
                    onChange={(e) => setUserChatTopic(e.target.value)}
                    className="w-full bg-neutral-950 border border-amber-500/15 focus:border-amber-500 text-white p-3.5 rounded-none outline-none text-xs focus:ring-0"
                    id="pref-topic-select"
                  >
                    <option value="Тихий сеанс (без бесед)">Тихий сеанс (хочу отдохнуть молча)</option>
                    <option value="О спорт и тренировках">О спорте, футболе и тренировках</option>
                    <option value="Об автомобилях и технике">Об автомобилях, запчастях и технике</option>
                    <option value="О бизнесе и технологиях">О бизнесе, инвестициях и современных технологиях</option>
                    <option value="Разговор на свободную тему">Разговор на усмотрение мастера</option>
                  </select>
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row justify-between items-center pt-2 gap-4">
                  <span className="text-white/40 text-xs font-light">
                    * Вы сможете изменить настройки в любой момент.
                  </span>
                  
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    {isSavedMsg && (
                      <span className="text-green-400 text-xs font-semibold">
                        ✓ Настройки сохранены
                      </span>
                    )}
                    <button
                      type="submit"
                      className="px-6 py-3 w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-black font-sans font-black text-xs uppercase tracking-widest rounded-none transition-all cursor-pointer pointer-events-auto shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                      id="save-preferences-btn"
                    >
                      Сохранить предпочтения
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Past Visits history list */}
            {pastBookings.length > 0 && (
              <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6">
                <h3 className="text-white font-black uppercase tracking-wider text-sm mb-4">История Посещений</h3>
                <div className="space-y-3">
                  {pastBookings.map((b) => (
                    <div key={b.id} className="flex justify-between items-center bg-neutral-950 p-4 border border-amber-500/10 rounded-none text-xs gap-4" id={`past-booking-${b.id}`}>
                      <div>
                        <span className="font-extrabold uppercase text-white block">
                          {b.services.map((s) => s.name).join(' + ')}
                        </span>
                        <span className="text-white/50 text-xs block mt-0.5">
                          Мастер: {b.barberName} • {new Date(b.date).toLocaleDateString('ru-RU')}
                        </span>
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-amber-500 font-bold font-mono block">{b.totalPrice} сом</span>
                        <span className={`text-[10px] font-black uppercase ${b.status === 'completed' ? 'text-amber-500' : 'text-neutral-600'}`}>
                          {b.status === 'completed' ? 'Завершен' : 'Отменен'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
