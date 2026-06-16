import { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data';
import { BarberService } from '../types';
import { Scissors, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

interface ServicesListProps {
  onSelectService: (service: BarberService) => void;
}

export default function ServicesList({ onSelectService }: ServicesListProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'haircut' | 'beard' | 'combo' | 'care'>('all');

  const tabs = [
    { id: 'all', name: 'Все услуги' },
    { id: 'haircut', name: 'Стрижки' },
    { id: 'beard', name: 'Борода' },
    { id: 'combo', name: 'Комплексы' },
    { id: 'care', name: 'СПА & Уход' },
  ];

  const filteredServices = SERVICES.filter(
    (service) => activeTab === 'all' || service.category === activeTab
  );

  return (
    <section id="services" className="py-24 bg-neutral-950 border-b border-amber-500/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-none bg-neutral-900 border border-amber-500/20 text-amber-500 text-xs font-mono tracking-widest uppercase mb-4">
            <Scissors className="h-3 w-3 rotate-95 text-amber-500" />
            <span>Прейскурант & Услуги</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black tracking-tight text-white uppercase mb-4">
            Наши Услуги & <span className="text-amber-500">Цены</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg font-light">
            Услуги премиального качества в районе Автовокзала Токмока. Подберем образ, который подчеркнет ваш характер и статус.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-none text-xs sm:text-sm font-bold uppercase tracking-[0.15em] transition-all duration-300 pointer-events-auto cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-black border-amber-500 font-black'
                  : 'bg-neutral-900/50 text-neutral-400 hover:text-amber-500 border border-amber-500/10 hover:border-amber-500/30'
              }`}
              id={`service-tab-${tab.id}`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Services Grid with Animation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group bg-neutral-900/60 border border-amber-500/10 rounded-none p-6 flex flex-col justify-between transition-all duration-300 gold-glow-hover"
              id={`service-item-${service.id}`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg sm:text-xl font-black uppercase text-white group-hover:text-amber-500 transition-colors">
                    {service.name}
                  </h3>
                  <div className="text-right ml-4">
                    <span className="text-lg sm:text-xl font-bold font-mono text-amber-500 bg-neutral-950 border border-amber-500/20 px-3 py-1 rounded-none group-hover:border-amber-500 group-hover:bg-amber-500/5 transition-all">
                      {service.price} сом
                    </span>
                  </div>
                </div>
                
                <p className="text-white/60 text-sm mb-6 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-amber-500/10">
                <div className="flex items-center space-x-2 text-white/40 text-xs font-mono">
                  <Clock className="h-4 w-4 text-amber-500/60" />
                  <span>{service.duration} минут</span>
                </div>
                
                <button
                  onClick={() => onSelectService(service)}
                  className="flex items-center space-x-1.5 text-xs font-bold tracking-widest uppercase text-white/80 group-hover:text-amber-400 group-hover:translate-x-1.5 transition-all duration-300 underline underline-offset-4 decoration-amber-500/20 hover:decoration-amber-500 cursor-pointer"
                  id={`book-service-${service.id}`}
                >
                  <span>Записаться</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promo Note about Quality */}
        <div className="mt-14 p-6 bg-neutral-900/60 border border-amber-500/15 rounded-none flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-neutral-950 border border-amber-500/20 rounded-none shrink-0">
              <ShieldCheck className="h-6 w-6 text-amber-500" />
            </div>
            <div>
              <h4 className="text-white font-black uppercase text-base tracking-wider">Косметика Премиум-Класса</h4>
              <p className="text-white/60 text-sm font-light">
                Мы используем только сертифицированные мировые бренды: Reuzel, Uppercut Deluxe, STMNT.
              </p>
            </div>
          </div>
          <div className="text-center md:text-right shrink-0">
            <span className="text-[11px] uppercase tracking-widest font-mono text-amber-500 block font-bold">Каждый 6-й сеанс — БЕСПЛАТНО!</span>
            <span className="text-white/45 text-xs block">при регистрации в программе лояльности</span>
          </div>
        </div>

      </div>
    </section>
  );
}
