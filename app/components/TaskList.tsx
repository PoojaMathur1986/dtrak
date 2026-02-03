"use client";

interface Task {
  id: string;
  title: string;
  type: 'task' | 'habit' | 'event';
  completed: boolean;
  time?: string;
}

interface TaskListProps {
  selectedDate: Date;
}

// Mock data - in real app this would come from API/state
const mockTasks: Task[] = [
  { id: '1', title: 'Morning workout', type: 'habit', completed: true, time: '7:00 AM' },
  { id: '2', title: 'Team standup meeting', type: 'event', completed: false, time: '9:30 AM' },
  { id: '3', title: 'Review project proposal', type: 'task', completed: false, time: '2:00 PM' },
  { id: '4', title: 'Read for 30 minutes', type: 'habit', completed: false, time: '8:00 PM' },
];

export default function TaskList({ selectedDate }: TaskListProps) {
  const tasks = mockTasks; // Filter by selectedDate in real app
  
  const getTypeColor = (type: Task['type']) => {
    switch (type) {
      case 'habit': return 'border-l-primary';
      case 'event': return 'border-l-accent';
      case 'task': return 'border-l-warning';
    }
  };

  const getTypeIcon = (type: Task['type']) => {
    switch (type) {
      case 'habit': return '🔄';
      case 'event': return '📅';
      case 'task': return '✓';
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 px-4">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-white mb-2">No tasks for today</h3>
        <p className="text-gray-400 text-center">
          Tap the + button to add your first task, habit, or event
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`
            bg-surface rounded-lg p-4 border-l-4 transition-all duration-200
            ${getTypeColor(task.type)}
            ${task.completed ? 'opacity-60' : ''}
          `}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 flex-1">
              <button
                className={`
                  w-6 h-6 rounded-full border-2 flex items-center justify-center
                  transition-colors duration-200
                  ${task.completed 
                    ? 'bg-primary border-primary text-bg' 
                    : 'border-gray-400 hover:border-primary'
                  }
                `}
              >
                {task.completed && <span className="text-xs">✓</span>}
              </button>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-sm">{getTypeIcon(task.type)}</span>
                  <h3 className={`font-medium ${task.completed ? 'line-through text-gray-400' : 'text-white'}`}>
                    {task.title}
                  </h3>
                </div>
                {task.time && (
                  <p className="text-sm text-gray-400 mt-1">{task.time}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}