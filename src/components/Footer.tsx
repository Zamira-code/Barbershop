import { useState } from 'react';
import { Scissors, MapPin, Phone, Mail, Instagram, Clock, Compass, Layers, Map } from 'lucide-react';

export default function Footer() {
  const [activeTab, setActiveTab] = useState<'interactive' | 'schematic'>('interactive');

  return (
    <footer id="contacts" className="bg-[#070707] pt-20 pb-10 border-t border-amber-500/15 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core contacts + map layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Contacts info details */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-amber-500/10 border border-amber-500/25 rounded-none shadow-[0_0_10px_rgba(212,175,55,0.1)]">
                  <Scissors className="h-6 w-6 text-amber-500 rotate-90" />
                </div>
                <div>
                  <span className="font-sans font-black text-2xl tracking-widest text-white block uppercase">
                    Tokmok
                  </span>
                  <span className="text-[11px] tracking-[0.3em] font-mono text-amber-500 uppercase block -mt-1 font-bold">
                    Barber Club
                  </span>
                </div>
              </div>
              <p className="text-white/60 text-sm max-w-md leading-relaxed font-light">
                Премиальный мужской клуб в самом сердце Токмака. Безупречные стрижки, оформление бород, приятные беседы и ароматный свежий кофе.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-neutral-900 border border-amber-500/15 text-amber-500 rounded-none translate-y-1">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-amber-500/60 text-[10px] uppercase tracking-widest font-mono font-bold">Адрес салона</h4>
                  <p className="text-white text-sm font-semibold mt-1">
                    г. Токмок, район Автовокзала
                  </p>
                  <p className="text-white/50 text-xs mt-0.5 font-light">
                    Удобная локация около Автовокзала города Токмок, отдельный премиальный вход со стороны парковочной зоны
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 bg-neutral-900 border border-amber-500/15 text-amber-500 rounded-none translate-y-1">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-amber-500/60 text-[10px] uppercase tracking-widest font-mono font-bold">Режим работы</h4>
                  <p className="text-white text-sm font-semibold mt-1">
                    Без выходных: с 10:00 до 21:00
                  </p>
                  <p className="text-white/50 text-xs mt-0.5 font-light">
                    Рекомендуем записываться за 1-2 дня онлайн или по телефону
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 bg-neutral-900 border border-amber-500/15 text-amber-500 rounded-none translate-y-1">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-amber-500/60 text-[10px] uppercase tracking-widest font-mono font-bold">Контакты & Резерв</h4>
                  <p className="text-white text-sm font-semibold mt-1">
                    +996 (700) 12-34-56
                  </p>
                  <p className="text-white/50 text-xs mt-0.5 font-light">
                    Доступен WhatsApp, Telegram для быстрых вопросов
                  </p>
                </div>
              </div>
            </div>

            {/* Social media connections */}
            <div className="flex items-center space-x-4 pt-2">
              <a 
                href="#contacts" 
                className="p-3 bg-neutral-950 text-amber-500/80 hover:text-amber-500 border border-amber-500/15 hover:border-amber-500 rounded-none transition-all shadow-[0_0_10px_rgba(212,175,55,0.05)]"
                title="Мы в Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <span className="text-amber-500/70 text-xs font-mono font-bold">@tokmokbarberclub</span>
            </div>
          </div>

          {/* Stylized schematic vector maps of Tokmok block or Interactive Google Maps */}
          <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6 flex flex-col justify-between h-full relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-amber-500/10 pb-4 mb-4 gap-4">
              <div>
                <span className="text-[10px] tracking-widest font-mono text-amber-500 uppercase block mb-1 font-bold">
                  КАК НАС НАЙТИ
                </span>
                <h3 className="text-white font-black text-lg uppercase tracking-wider">
                  {activeTab === 'schematic' ? 'Схема Ориентиров' : 'Интерактивная Карта'}
                </h3>
              </div>
              
              {/* Tab Selector Buttons */}
              <div className="flex bg-neutral-950 p-1 border border-amber-500/15 rounded-none">
                <button
                  onClick={() => setActiveTab('schematic')}
                  className={`px-3 py-1.5 text-[10px] font-mono font-bold uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                    activeTab === 'schematic'
                      ? 'bg-amber-500 text-black'
                      : 'text-white/60 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  Схема
                </button>
                <button
                  onClick={() => setActiveTab('interactive')}
                  className={`px-3 py-1.5 text-[10px] font-mono font-bold uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                    activeTab === 'interactive'
                      ? 'bg-amber-500 text-black'
                      : 'text-white/60 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  Карта
                </button>
              </div>
            </div>

            {activeTab === 'schematic' ? (
              /* Schematic design representing beautiful retro street maps */
              <div className="bg-neutral-950 border border-amber-500/10 rounded-none p-4 aspect-[4/3] flex flex-col justify-between relative overflow-hidden text-neutral-400 font-sans text-xs">
                
                {/* Street grid representation */}
                {/* Shamsinskaya Street vertical */}
                <div className="absolute left-[30%] top-0 bottom-0 w-8 bg-neutral-900 border-l border-r border-amber-500/5 flex items-center justify-center">
                  <span className="text-[9px] uppercase tracking-wider font-mono text-neutral-600 rotate-90 whitespace-nowrap">ул. Шамсинская</span>
                </div>

                {/* Lenin Street horizontal */}
                <div className="absolute left-0 right-0 top-[40%] h-8 bg-neutral-900 border-t border-b border-amber-500/5 flex items-center justify-center">
                  <span className="text-[9px] uppercase tracking-wider font-mono text-neutral-600 whitespace-nowrap">ул. Ленина</span>
                </div>

                {/* Landmark 1: Central Square Tokmok (Мэрия / Площадь) */}
                <div className="absolute top-[5%] right-[10%] w-[35%] h-[25%] bg-neutral-900/90 border border-amber-500/15 rounded-none p-2 flex flex-col justify-center text-center">
                  <span className="font-bold text-amber-500/70 text-[10px] block uppercase leading-tight">Центральная Площадь</span>
                  <span className="text-[8px] text-neutral-500 block">Мэрия г. Токмок</span>
                </div>

                {/* Landmark 2: Avtovokzal area where Barber Club is located */}
                <div className="absolute bottom-[5%] right-[10%] w-[38%] h-[35%] bg-neutral-900 border border-amber-500/20 rounded-none p-2.5 flex flex-col justify-between shadow-[0_0_15px_rgba(212,175,55,0.05)]">
                  <div>
                    <span className="font-bold text-white text-[10px] block uppercase leading-tight">Автовокзал Токмок</span>
                    <span className="text-[7px] text-neutral-500 block mt-0.5">У входа паркинг</span>
                  </div>
                  
                  {/* Tokmok Barber Club inside / near Avtovokzal */}
                  <div className="bg-amber-500/10 border border-amber-500/35 rounded-none p-1 flex items-center space-x-1 justify-center animate-pulse">
                    <span className="text-[9px] font-black tracking-widest text-amber-500 uppercase">💈 TBC BARBER</span>
                  </div>
                </div>

                {/* Landmark 3: Central Park area (Парк) */}
                <div className="absolute top-[5%] left-[5%] w-[20%] h-[30%] bg-neutral-900/60 border border-amber-500/5 rounded-none p-1.5 flex items-center justify-center text-center">
                  <span className="font-bold text-amber-500/30 text-[10px] uppercase leading-tight">Городской Парк</span>
                </div>

                {/* Central Crossroads marker direction arrow */}
                <div className="absolute top-[48%] left-[27%]">
                  <Compass className="h-5 w-5 text-amber-500/40 animate-spin-slow" />
                </div>

              </div>
            ) : (
              /* Google Maps Interactive Iframe */
              <div className="bg-neutral-950 border border-amber-500/15 rounded-none p-1 aspect-[4/3] relative overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.05)]">
                <iframe
                  title="Tokmok Barber Club Interactive Map"
                  src="https://maps.google.com/maps?q=42.8422,75.3014&z=17&t=m&hl=ru&output=embed"
                  className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 rounded-none select-none"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <p className="text-white/50 text-xs leading-relaxed mt-4 font-light">
              * Около Автовокзала предусмотрена просторная бесплатная парковка для всех гостей барбершопа.
            </p>
          </div>

        </div>

        {/* copyright and attribution lines */}
        <div className="pt-8 border-t border-amber-500/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 gap-4">
          <p>© {new Date().getFullYear()} Tokmok Barber Club. Все права защищены.</p>
          <p className="font-mono text-[10px] tracking-widest text-amber-500/60 font-bold">
            СДЕЛАНО В ТОКМОКЕ • КЫРГЫЗСТАН
          </p>
        </div>

      </div>
    </footer>
  );
}
