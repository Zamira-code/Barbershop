import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TOKMOK_REVIEWS } from '../data';
import { Star, MessageSquare, Check, Sparkles } from 'lucide-react';
import { User as UserType } from '../types';

interface ReviewsProps {
  currentUser: UserType | null;
  onOpenCabinet: () => void;
}

export default function Reviews({ currentUser, onOpenCabinet }: ReviewsProps) {
  const [reviews, setReviews] = useState(TOKMOK_REVIEWS);
  const [newReviewText, setNewReviewText] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const newRev = {
      id: `r-${Date.now()}`,
      userName: currentUser ? currentUser.name : 'Гость',
      rating: rating,
      date: new Date().toLocaleDateString('ru-RU'),
      comment: newReviewText,
    };

    setReviews([newRev, ...reviews]);
    setNewReviewText('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="reviews" className="py-24 bg-neutral-950 border-b border-amber-500/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-none bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-mono tracking-widest uppercase mb-4">
            <MessageSquare className="h-3.5 w-3.5 text-amber-500" />
            <span>Голос Клиентов</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black tracking-tight text-white uppercase mb-4">
            Отзывы о наших мастераx
          </h2>
          <p className="text-white/60 text-base sm:text-lg font-light">
            Мужчины доверяют нам свои бороды и волосы. Вот что говорят постоянные гости нашего клуба в центре Токмака.
          </p>
        </div>

        {/* Layout: Reviews List (Left/Right) + Add Review Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence initial={false}>
              {reviews.map((rev) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6"
                  id={`review-item-${rev.id}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-white font-extrabold uppercase tracking-wide text-base">{rev.userName}</h4>
                      <p className="text-amber-500/40 text-xs font-mono mt-0.5">{rev.date}</p>
                    </div>
                    
                    {/* Stars */}
                    <div className="flex items-center space-x-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rev.rating
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-neutral-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-white/70 text-sm leading-relaxed italic font-light">
                    «{rev.comment}»
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Leave a review Panel */}
          <div className="bg-neutral-900/60 border border-amber-500/15 rounded-none p-6 h-fit sticky top-24">
            <h3 className="text-lg font-black text-white uppercase tracking-wider mb-2 flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span>Оставить Отзыв</span>
            </h3>
            
            {currentUser ? (
              <form onSubmit={handleSubmitReview} className="space-y-4" id="feedback-form">
                <p className="text-white/55 text-xs font-light">
                  Вы пишите от имени: <strong className="text-amber-500 font-bold">{currentUser.name}</strong>
                </p>

                {/* Star selection */}
                <div>
                  <label className="block text-xs font-mono text-amber-500/70 uppercase mb-1.5 font-bold">Ваша оценка</label>
                  <div className="flex items-center space-x-2">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const starVal = i + 1;
                      return (
                        <button
                          type="button"
                          key={i}
                          onClick={() => setRating(starVal)}
                          className="p-1 hover:scale-110 transition-transform pointer-events-auto cursor-pointer"
                          id={`star-select-${starVal}`}
                        >
                          <Star
                            className={`h-6 w-6 ${
                              starVal <= rating
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-[#2D2D2D] hover:text-amber-500/50'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-xs font-mono text-amber-500/70 uppercase mb-1.5 font-bold" htmlFor="feedback-comment">
                    Ваш отзыв
                  </label>
                  <textarea
                    id="feedback-comment"
                    rows={4}
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    placeholder="Например: Отличная стрижка, спасибо Адилю за аккуратность!"
                    className="w-full bg-neutral-950 border border-amber-500/15 focus:border-amber-500 text-white rounded-none p-3 text-sm focus:outline-none focus:ring-0 focus:ring-neutral-950"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-black font-sans font-black text-xs tracking-widest uppercase rounded-none transition-all pointer-events-auto cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                  id="submit-feedback-btn"
                >
                  Отправить отзыв
                </button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-2.5 bg-green-950/40 border border-green-800 rounded-none flex items-center space-x-2 text-green-400 text-xs"
                  >
                    <Check className="h-4 w-4" />
                    <span>Спасибо! Ваш отзыв опубликован.</span>
                  </motion.div>
                )}
              </form>
            ) : (
              <div className="text-center py-6">
                <p className="text-white/60 text-sm mb-6 leading-relaxed font-light">
                  Пожалуйста, войдите в свой личный кабинет, чтобы иметь возможность делиться впечатлениями от визитов у нас.
                </p>
                <button
                  onClick={onOpenCabinet}
                  className="px-6 py-3.5 bg-neutral-950 border border-amber-500/20 hover:border-amber-500 hover:text-black hover:bg-amber-500 text-white rounded-none text-xs font-black tracking-widest uppercase transition-all pointer-events-auto cursor-pointer"
                  id="reviews-login-btn"
                >
                  Авторизоваться
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
