"use client";

import { useState } from "react";
import DateCarousel from "./components/DateCarousel";
import TaskList from "./components/TaskList";
import FloatingActionButton from "./components/FloatingActionButton";
import AddItemModal from "./components/AddItemModal";

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-white">
      {/* Container with max width for larger screens */}
      <div className="max-w-md mx-auto min-h-screen flex flex-col relative">
        {/* Sticky Date Carousel */}
        <DateCarousel 
          selectedDate={selectedDate} 
          onDateSelect={setSelectedDate} 
        />
        
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto pb-24">
          <TaskList selectedDate={selectedDate} />
        </main>
        
        {/* Sticky Footer with FAB */}
        <FloatingActionButton onClick={() => setIsModalOpen(true)} />
        
        {/* Add Item Modal */}
        <AddItemModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </div>
  );
}
