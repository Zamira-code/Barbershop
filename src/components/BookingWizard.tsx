import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, BARBERS, TIME_SLOTS } from '../data';
import { Barber, BarberService, Booking, User } from '../types';
import { 
  Scissors, User as UserIcon, Calendar as CalendarIcon, 
  Clock, CreditCard, ChevronRight, ChevronLeft, Check, CheckCircle2, AlertCircle
} from 'lucide-react';

interface BookingWizardProps {
  currentUser: User | null;
  onBookingComplete: (newBooking: Booking) => void;
  initialSelectedService: BarberService | null;
  initialSelectedBarber: Barber | null;
  onCloseWizard: () => void;
}

export default function BookingWizard({
  currentUser,
  onBookingComplete,
  initialSelectedService,
  initialSelectedBarber,
  onCloseWizard,
}: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<BarberService[]>([]);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  
  // Date & Time
  const todayStr = new Date().toISOString().split('T')[0];
  const [bookingDate, setBookingDate] = useState(todayStr);
  const [bookingTime, setBookingTime] = useState('');

  // User input fields
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [bookingError, setBookingError] = useState('');

  // Prepopulate if provided from parent sections
  useEffect(() => {
    if (initialSelectedService) {
      setSelectedServices([initialSelectedService]);
      setStep(2); // Go to step 2 (select barber)
    }
  }, [initialSelectedService]);

  useEffect(() => {
    if (initialSelectedBarber) {
      setSelectedBarber(initialSelectedBarber);
      if (selectedServices.length > 0) {
        setStep(3); // Go to step 3 (date & time)
      } else {
        setStep(1); // Choose service first
      }
    }
  }, [initialSelectedBarber, selectedServices]);

  // Sync logged in user details
  useEffect(() => {
    if (currentUser) {
      setClientName(currentUser.name);
      setClientPhone(currentUser.phone);
      if (currentUser.email) setClientEmail(currentUser.email);
    }
  }, [currentUser]);

  // Calculations
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selectedServices.reduce((sum, s) => sum + s.duration, 0);

  const toggleService = (service: BarberService) => {
    if (selectedServices.some((s) => s.id === service.id)) {
      setSelectedServices(selectedServices.filter((s) => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleNextStep = () => {
    setBookingError('');
    if (step === 1) {
      if (selectedServices.length === 0) {
        setBookingError('Пожалуйста, выберите хотя бы одну услугу.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedBarber) {
        setBookingError('Пожалуйста, выберите мастера.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!bookingDate) {
        setBookingError('Выберите дату записи.');
        return;
      }
      if (!bookingTime) {
        setBookingError('Выберите удобное время.');
        return;
      }
      setStep(4);
    }
  };

  const handlePrevStep = () => {
    setBookingError('');
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setBookingError('Имя и номер телефона обязательны для заполнения.');
      return;
    }

    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      userId: currentUser ? currentUser.id : 'guest',
      userName: clientName,
      userPhone: clientPhone,
      userEmail: clientEmail || undefined,
      barberId: selectedBarber!.id,
      barberName: selectedBarber!.name,
      services: selectedServices,
      totalPrice: totalPrice,
      date: bookingDate,
      timeSlot: bookingTime,
      status: 'active',
    };

    onBookingComplete(newBooking);
    setStep(5); // Go to success screen
  };

  const getStepTitle = () => {
    switch (step) {
      case 1: return 'Выбор Услуг';
      case 2: return 'Выбор Барбера';
      case 3: return 'Дата и Время';
      case 4: return 'Ваши Данные';
      case 5: return 'Готово!';
      default: return '';
    }
  };

  return (
    <section id="booking-section" className="py-24 bg-[#0D0D0D] border-b border-amber-500/10 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Booking Card Frame */}
        <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none overflow-hidden shadow-2xl backdrop-blur-md">
          
          {/* Header Banner */}
          <div className="bg-[#0A0A0A] p-6 sm:p-8 border-b border-amber-500/10 flex items-center justify-between">
            <div>
              <span className="text-[10px] tracking-[0.3em] font-mono text-amber-500/70 uppercase block mb-1 font-bold">
                Круглосуточная запись онлайн
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">
                {getStepTitle()}
              </h2>
            </div>
            {step < 5 && (
              <span className="text-xs font-mono text-amber-500 bg-neutral-950 border border-amber-500/20 px-3 py-1 rounded-none font-bold">
                Шаг {step} из 4
              </span>
            )}
          </div>

          {/* Stepper Progress Bar */}
          {step < 5 && (
            <div className="w-full bg-neutral-950 h-1.5 flex">
              <div className={`h-full transition-all duration-300 ${step >= 1 ? 'bg-amber-500 w-1/4' : 'bg-neutral-905'}`} />
              <div className={`h-full transition-all duration-300 ${step >= 2 ? 'bg-amber-500 w-1/4' : 'bg-neutral-905'}`} />
              <div className={`h-full transition-all duration-300 ${step >= 3 ? 'bg-amber-500 w-1/4' : 'bg-neutral-905'}`} />
              <div className={`h-full transition-all duration-300 ${step >= 4 ? 'bg-amber-500 w-1/4' : 'bg-neutral-905'}`} />
            </div>
          )}

          {/* Step Contents */}
          <div className="p-6 sm:p-8">
            {bookingError && (
              <div className="mb-6 p-4 bg-red-950/40 border border-red-900/55 rounded-none flex items-center space-x-3 text-red-400 text-sm">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{bookingError}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                  <p className="text-neutral-400 text-sm">
                    Выберите одну или несколько услуг. Мы посчитаем суммарное время и общую стоимость на следующем шаге.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SERVICES.map((service) => {
                      const isSelected = selectedServices.some((s) => s.id === service.id);
                      return (
                        <button
                          key={service.id}
                          onClick={() => toggleService(service)}
                          className={`p-4 rounded-none border text-left flex items-start justify-between transition-all duration-300 ${
                            isSelected
                              ? 'bg-amber-500/5 border-amber-500 shadow-[0_0_15px_rgba(212,175,55,0.1)]'
                              : 'bg-neutral-900/30 border-amber-500/10 hover:border-amber-500/35'
                          }`}
                          id={`step1-service-${service.id}`}
                        >
                          <div className="flex-1 pr-3">
                            <div className="flex items-center space-x-2">
                              {isSelected ? (
                                <span className="p-0.5 bg-amber-500 text-black rounded-none block">
                                  <Check className="h-3 w-3" />
                                </span>
                              ) : (
                                <Scissors className="h-3.5 w-3.5 text-amber-500/60" />
                              )}
                              <h4 className="text-white font-black uppercase text-sm sm:text-base">{service.name}</h4>
                            </div>
                            <p className="text-white/60 text-xs mt-1.5 line-clamp-2 leading-relaxed font-light">
                              {service.description}
                            </p>
                            <div className="flex items-center space-x-3 mt-3 text-[11px] font-mono text-neutral-500">
                              <span className="flex items-center space-x-1">
                                <Clock className="h-3.5 w-3.5 text-neutral-400" />
                                <span>{service.duration} мин</span>
                              </span>
                            </div>
                          </div>
                          
                          <div className="text-right shrink-0">
                            <span className="text-white font-mono font-bold text-sm sm:text-base">
                              {service.price} сом
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                  <p className="text-neutral-400 text-sm">
                    У нас работают опытные профессионалы. Выберите мастера для проведения процедур:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {BARBERS.map((barber) => {
                      const isSelected = selectedBarber?.id === barber.id;
                      return (
                        <button
                          key={barber.id}
                          onClick={() => setSelectedBarber(barber)}
                          className={`p-4 rounded-none border text-left flex items-center space-x-4 transition-all duration-300 ${
                            isSelected
                              ? 'bg-amber-500/5 border-amber-500 shadow-[0_0_15px_rgba(212,175,55,0.1)]'
                              : 'bg-neutral-900/30 border-amber-500/10 hover:border-amber-500/35'
                          }`}
                          id={`step2-barber-${barber.id}`}
                        >
                          <div className="h-16 w-16 bg-neutral-950 border border-amber-500/15 overflow-hidden flex items-center justify-center shrink-0">
                            {barber.photoUrl ? (
                              <img
                                src={barber.photoUrl}
                                alt={barber.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-500"
                              />
                            ) : (
                              <span className="text-2xl">{barber.avatar}</span>
                            )}
                          </div>
                          <div>
                            <h4 className="text-white font-black uppercase text-base group-hover:text-amber-500">{barber.name}</h4>
                            <p className="text-amber-500/80 text-xs mt-0.5 font-semibold">{barber.specialty}</p>
                            <span className="inline-block mt-2 text-[10px] bg-neutral-950 border border-amber-500/20 text-white px-2 py-0.5 rounded-none font-mono uppercase">
                              ★ <span className="text-amber-500 font-bold">{barber.rating}</span> • {barber.experience}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                  <p className="text-neutral-400 text-sm">
                    Выберите удобную дату и время визита в наш барбершоп в центре Токмака:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Date Selector */}
                    <div>
                      <label className="block text-[10px] font-mono text-white/40 uppercase mb-2">
                        Выберите дату
                      </label>
                      <input
                        type="date"
                        min={todayStr}
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-neutral-950 border border-white/10 focus:border-white text-white p-4 rounded-none outline-none focus:ring-0 font-mono text-sm"
                        id="booking-date-input"
                      />
                    </div>

                    {/* Time slots Selector */}
                    <div>
                      <label className="block text-[10px] font-mono text-white/40 uppercase mb-2">
                        Доступное время
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const isSelected = bookingTime === slot;
                          return (
                            <button
                              type="button"
                              key={slot}
                              onClick={() => setBookingTime(slot)}
                              className={`py-2.5 rounded-none text-center font-mono text-sm font-semibold transition-all ${
                                isSelected
                                  ? 'bg-white text-black'
                                  : 'bg-neutral-900/50 hover:bg-neutral-900 text-white border border-white/10'
                              }`}
                              id={`step3-time-slot-${slot}`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  <form onSubmit={handleConfirmBooking} className="space-y-6" id="booking-details-form">
                    <p className="text-white/60 text-sm font-light">
                      Оставьте ваши контакты. Данная запись отобразится в вашем личном кабинете, чтобы вы могли легко отслеживать и переносить её.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-white/40 uppercase mb-2">Ваше Имя</label>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Шамиль"
                          className="w-full bg-neutral-950 border border-white/10 focus:border-white text-white p-3.5 rounded-none outline-none text-sm"
                          id="client-name-input"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-white/40 uppercase mb-2">Номер Телефона</label>
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+996 (700) 12-34-56"
                          className="w-full bg-neutral-950 border border-white/10 focus:border-white text-white p-3.5 rounded-none outline-none text-sm font-mono"
                          id="client-phone-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-white/40 uppercase mb-2">Email (Опционально)</label>
                      <input
                        type="email"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="w-full bg-neutral-950 border border-white/10 focus:border-white text-white p-3.5 rounded-none outline-none text-sm"
                        id="client-email-input"
                      />
                    </div>
                  </form>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="inline-flex p-4 bg-green-500/5 border border-green-500/20 text-green-400 rounded-none">
                    <CheckCircle2 className="h-14 w-14" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-white uppercase tracking-wider">Вы успешно записаны!</h3>
                    <p className="text-white/60 text-sm max-w-md mx-auto font-light">
                      Поздравляем с бронированием! Мы с нетерпением ждем вас в <strong className="text-white">Tokmok Barber Club</strong>. Смс-подтверждение отправлено на ваш телефон.
                    </p>
                  </div>

                  {/* Booking Receipt Summary Card */}
                  <div className="max-w-md mx-auto bg-neutral-950 border border-white/10 rounded-none p-6 text-left space-y-4">
                    <div className="flex justify-between border-b border-white/5 pb-3">
                      <span className="text-white/40 text-xs uppercase font-mono">Барбер</span>
                      <span className="text-white font-bold text-sm">{selectedBarber?.name}</span>
                    </div>

                    <div className="flex justify-between border-b border-white/5 pb-3">
                      <span className="text-white/40 text-xs uppercase font-mono">Дата & Время</span>
                      <span className="text-white font-bold text-sm">
                        {new Date(bookingDate).toLocaleDateString('ru-RU')} в {bookingTime}
                      </span>
                    </div>

                    <div className="border-b border-white/5 pb-3">
                      <span className="text-white/40 text-xs uppercase font-mono block mb-1">Выбранные Услуги</span>
                      <div className="space-y-1">
                        {selectedServices.map((srv) => (
                          <div key={srv.id} className="flex justify-between text-xs">
                            <span className="text-[#F5F5F5] font-light">{srv.name}</span>
                            <span className="text-white font-mono font-bold">{srv.price} сом</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between pt-1">
                      <span className="text-white text-xs font-black uppercase tracking-widest">Итого к оплате</span>
                      <span className="text-white font-black font-mono text-lg">{totalPrice} сом</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      onClick={onCloseWizard}
                      className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-black font-sans font-black text-xs uppercase tracking-widest rounded-none transition-all cursor-pointer pointer-events-auto shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                      id="finish-booking-btn"
                    >
                      На главную
                    </button>
                    <button
                      onClick={() => {
                        window.location.hash = '#cabinet-tab';
                        onCloseWizard();
                      }}
                      className="px-6 py-3.5 bg-neutral-950 border border-amber-500/20 hover:border-amber-500 text-white rounded-none text-xs font-black tracking-widest uppercase transition-all cursor-pointer pointer-events-auto"
                      id="view-in-cabinet-btn"
                    >
                      В Личный Кабинет
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Controls for Navigation (Steps 1 to 4) */}
          {step < 5 && (
            <div className="bg-[#0A0A0A] px-6 sm:px-8 py-5 border-t border-amber-500/10 flex justify-between items-center">
              
              {/* Left action / Summary */}
              <div>
                {step > 1 && (
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center space-x-1 text-xs text-white/60 hover:text-amber-500 font-bold uppercase tracking-widest transition-colors pointer-events-auto cursor-pointer"
                    id="prev-step-btn"
                  >
                    <ChevronLeft className="h-4 w-4 text-amber-500" />
                    <span>Назад</span>
                  </button>
                )}
              </div>

              {/* Right Summary and Next actions */}
              <div className="flex items-center space-x-6">
                <div className="hidden sm:flex flex-col text-right text-xs">
                  <span className="text-[9px] text-[#F5F5F5]/40 uppercase font-mono">Общая стоимость</span>
                  <span className="text-amber-500 font-bold font-mono">{totalPrice} сом ({totalDuration} мин)</span>
                </div>

                {step === 4 ? (
                  <button
                    onClick={handleConfirmBooking}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-sans font-black text-xs tracking-widest uppercase rounded-none transition-all pointer-events-auto cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                    id="confirm-booking-btn"
                  >
                    Завершить Запись
                  </button>
                ) : (
                  <button
                    onClick={handleNextStep}
                    className="flex items-center space-x-1.5 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-sans font-black text-xs tracking-widest uppercase rounded-none transition-all pointer-events-auto cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                    id="next-step-btn"
                  >
                    <span>Продолжить</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
