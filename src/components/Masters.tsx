import { motion } from 'motion/react';
import { BARBERS } from '../data';
import { Barber } from '../types';
import { Star, Award, Sparkles, ArrowRight } from 'lucide-react';

interface MastersProps {
  onSelectBarber: (barber: Barber) => void;
}

export default function Masters({ onSelectBarber }: MastersProps) {
  return (
    <section id="barbers" className="py-24 bg-neutral-950 border-b border-amber-500/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-none bg-neutral-900 border border-amber-500/20 text-amber-500 text-xs font-mono tracking-widest uppercase mb-4">
            <Sparkles className="h-3 w-3 text-amber-500" />
            <span>Команда Профессионалов</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black tracking-tight text-white uppercase mb-4">
            Наши <span className="text-amber-500">Топ-Мастера</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg font-light">
            У каждого нашего мастера свой неповторимый почерк и безупречное чувство стиля. Выбирайте профессионала, которому доверите свой образ.
          </p>
        </div>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BARBERS.map((barber, idx) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-neutral-900/60 border border-amber-500/10 rounded-none overflow-hidden transition-all duration-300 flex flex-col h-full justify-between gold-glow-hover"
              id={`barber-card-${barber.id}`}
            >
              {/* Photo placeholder or custom icon avatar */}
              <div className="relative h-64 bg-neutral-900 flex items-center justify-center border-b border-amber-500/10 overflow-hidden">
                {/* Background decorative ring */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)] z-10 pointer-events-none" />
                
                {barber.photoUrl ? (
                  <img
                    src={barber.photoUrl}
                    alt={barber.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none brightness-75 group-hover:brightness-100"
                  />
                ) : (
                  /* Big stylistic avatar fallback */
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300 select-none">
                    {barber.avatar}
                  </span>
                )}

                {/* Rating badge */}
                <div className="absolute bottom-3 right-3 bg-neutral-950/90 backdrop-blur-md px-3 py-1 border border-amber-500/20 rounded-none flex items-center space-x-1.5 z-20">
                  <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-white text-xs font-mono font-bold">{barber.rating}</span>
                </div>
              </div>

              {/* Info panel */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-black text-white group-hover:text-amber-500 transition-colors uppercase mb-1">
                    {barber.name}
                  </h3>
                  <p className="text-amber-500 text-xs font-mono tracking-wider uppercase mb-3 font-semibold">
                    {barber.specialty}
                  </p>
                  
                  {/* Stats */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2 text-white/60 text-xs">
                      <Award className="h-4 w-4 text-amber-500/80" />
                      <span>{barber.experience}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/40 text-xs">
                      <span>Свыше {barber.reviewsCount} отзывов клиентов</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onSelectBarber(barber)}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-neutral-950 border border-amber-500/20 group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-black rounded-none text-xs font-black tracking-widest uppercase text-white transition-all duration-300 cursor-pointer"
                  id={`book-with-barber-${barber.id}`}
                >
                  <span>Записаться к нему</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
