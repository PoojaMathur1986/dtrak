interface FloatingActionButtonProps {
  onClick: () => void;
}

export default function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <>
      {/* Footer Background */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-surface to-surface/50 pointer-events-none z-10" />
      
      {/* Floating Action Button */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <button
          onClick={onClick}
          className="
            w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full shadow-xl
            flex items-center justify-center
            transition-all duration-200
            hover:scale-110 hover:shadow-2xl hover:from-primary/90 hover:to-primary/70
            active:scale-95
            ring-4 ring-primary/20
          "
          aria-label="Add new item"
        >
          <svg 
            className="w-5 h-5 text-bg" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2.5} 
              d="M12 4v16m8-8H4" 
            />
          </svg>
        </button>
      </div>
    </>
  );
}