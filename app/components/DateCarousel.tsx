"use client";

import { useRef, useEffect, useMemo } from "react";

interface DateCarouselProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export default function DateCarousel({ selectedDate, onDateSelect }: DateCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const dates = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - 7 + i);
      return date;
    });
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      const selectedIndex = dates.findIndex(date => 
        date.toDateString() === selectedDate.toDateString()
      );
      const element = scrollRef.current.children[selectedIndex] as HTMLElement;
      if (element) {
        element.scrollIntoView({ behavior: "smooth", inline: "center" });
      }
    }
  }, [selectedDate, dates]);

  const formatDate = (date: Date) => ({
    day: date.getDate(),
    weekday: date.toLocaleDateString('en', { weekday: 'short' })
  });

  const isToday = (date: Date) => date.toDateString() === new Date().toDateString();
  const isSelected = (date: Date) => date.toDateString() === selectedDate.toDateString();

  return (
    <div className="sticky top-0 z-10 bg-surface border-b border-bg shadow-lg">
      <div 
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide px-4 py-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {dates.map((date) => {
          const { day, weekday } = formatDate(date);
          const selected = isSelected(date);
          const today = isToday(date);
          
          return (
            <button
              key={date.toISOString()}
              onClick={() => onDateSelect(date)}
              className={`
                flex-shrink-0 flex flex-col items-center justify-center
                w-16 h-16 rounded-2xl transition-all duration-300
                ${selected 
                  ? 'bg-gradient-to-br from-primary to-primary/80 text-bg scale-110 shadow-lg ring-2 ring-primary/30' 
                  : today 
                    ? 'bg-accent/30 text-accent' 
                    : 'bg-bg/50 text-white hover:bg-bg/70 hover:scale-105'
                }
              `}
            >
              <span className="text-xs font-medium opacity-80">{weekday}</span>
              <span className="text-lg font-bold">{day}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}