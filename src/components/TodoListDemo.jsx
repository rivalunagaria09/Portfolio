import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  Check, 
  ListFilter, 
  Calendar, 
  Tag, 
  Sparkles, 
  AlertCircle,
  Clock,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Review Parul University AI Coursework notes',
    category: 'Study',
    priority: 'High',
    completed: true,
    createdAt: 'Today'
  },
  {
    id: 2,
    title: 'Optimize Python LSB image encoding bitstream',
    category: 'Coding',
    priority: 'High',
    completed: false,
    createdAt: 'Today'
  },
  {
    id: 3,
    title: 'Implement AES-256 payload encryption layer',
    category: 'Security',
    priority: 'Medium',
    completed: false,
    createdAt: 'Yesterday'
  },
  {
    id: 4,
    title: 'Prepare Java OOP design patterns presentation',
    category: 'Academic',
    priority: 'Low',
    completed: false,
    createdAt: '2 days ago'
  }
];

export default function TodoListDemo() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('riva_portfolio_tasks');
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch (e) {
      return INITIAL_TASKS;
    }
  });

  const [inputTitle, setInputTitle] = useState('');
  const [inputCategory, setInputCategory] = useState('Coding');
  const [inputPriority, setInputPriority] = useState('Medium');
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  useEffect(() => {
    try {
      localStorage.setItem('riva_portfolio_tasks', JSON.stringify(tasks));
    } catch (e) {
      // ignore
    }
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: inputTitle.trim(),
      category: inputCategory,
      priority: inputPriority,
      completed: false,
      createdAt: 'Just now'
    };

    setTasks([newTask, ...tasks]);
    setInputTitle('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const nextState = !task.completed;
        if (nextState) {
          // Soft confetti on completion
          try {
            confetti({
              particleCount: 25,
              spread: 40,
              origin: { y: 0.75 },
              colors: ['#10b981', '#34d399', '#06b6d4']
            });
          } catch (err) {}
        }
        return { ...task, completed: nextState };
      }
      return task;
    }));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  const resetDefaultTasks = () => {
    setTasks(INITIAL_TASKS);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      case 'Medium':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      default:
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Coding':
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      case 'Security':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'Study':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default:
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="rounded-2xl bg-[#090d15] border border-cyan-500/30 p-5 sm:p-7 shadow-2xl relative overflow-hidden">
      
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base sm:text-lg font-bold text-white">
                Live Interactive To-Do &amp; Task Manager
              </h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyan-500/20 text-cyan-300">
                React + LocalStorage
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive testbed with state persistence, priority scheduling, and categories
            </p>
          </div>
        </div>

        {/* Progress summary badge */}
        <div className="flex items-center gap-3 bg-dark-850 px-3.5 py-1.5 rounded-xl border border-slate-800">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-mono">Completion Rate</span>
            <span className="text-xs font-bold text-emerald-400 font-mono">
              {completedCount} / {totalCount} Done ({progressPercent}%)
            </span>
          </div>
          <div className="w-10 h-10 rounded-full flex items-center justify-center relative font-mono text-xs font-bold text-white">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-400 transition-all duration-500 ease-out"
                strokeDasharray={`${progressPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[10px]">{progressPercent}%</span>
          </div>
        </div>
      </div>

      <div className="pt-6 space-y-6">
        
        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="p-4 rounded-xl bg-dark-900 border border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={inputTitle}
              onChange={(e) => setInputTitle(e.target.value)}
              placeholder="Add a new task (e.g. Build REST API endpoints, study graph algorithms)..."
              className="flex-1 bg-[#06080d] text-slate-100 text-sm px-4 py-2.5 rounded-xl border border-slate-700 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all font-sans"
            />
            
            <div className="flex items-center gap-2">
              <select
                value={inputCategory}
                onChange={(e) => setInputCategory(e.target.value)}
                className="bg-[#06080d] text-xs font-medium text-slate-300 px-3 py-2.5 rounded-xl border border-slate-700 focus:border-cyan-500 focus:outline-none"
              >
                <option value="Coding">Coding</option>
                <option value="Security">Security</option>
                <option value="Study">Study</option>
                <option value="Academic">Academic</option>
              </select>

              <select
                value={inputPriority}
                onChange={(e) => setInputPriority(e.target.value)}
                className="bg-[#06080d] text-xs font-medium text-slate-300 px-3 py-2.5 rounded-xl border border-slate-700 focus:border-cyan-500 focus:outline-none"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <button
                type="submit"
                disabled={!inputTitle.trim()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-bold text-xs shadow-md shadow-cyan-500/20 disabled:opacity-40 transition-all cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add Task</span>
              </button>
            </div>
          </div>
        </form>

        {/* Filter and Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-dark-900 border border-slate-800">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-md capitalize font-medium transition-colors ${
                  filter === f
                    ? 'bg-cyan-500 text-dark-950 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f} ({f === 'all' ? tasks.length : f === 'active' ? totalCount - completedCount : completedCount})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {completedCount > 0 && (
              <button
                type="button"
                onClick={clearCompleted}
                className="text-[11px] text-slate-400 hover:text-rose-400 font-medium px-2 py-1 rounded hover:bg-white/5 transition-colors"
              >
                Clear Completed
              </button>
            )}
            <button
              type="button"
              onClick={resetDefaultTasks}
              className="text-[11px] text-slate-500 hover:text-slate-300 px-2 py-1 rounded hover:bg-white/5 transition-colors font-mono"
            >
              Reset Samples
            </button>
          </div>
        </div>

        {/* Task List Items */}
        <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
          {filteredTasks.length === 0 ? (
            <div className="p-8 text-center rounded-xl bg-dark-900/50 border border-dashed border-slate-800 text-slate-500 text-xs space-y-1">
              <CheckCircle2 className="w-6 h-6 text-slate-600 mx-auto mb-1" />
              <p className="font-semibold text-slate-400">No tasks in this view!</p>
              <p>Type a task above to schedule your next milestone.</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all ${
                  task.completed
                    ? 'bg-dark-900/40 border-slate-800/60 opacity-60'
                    : 'bg-dark-900 border-slate-800 hover:border-slate-700 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="p-1 text-slate-400 hover:text-emerald-400 focus:outline-none transition-colors shrink-0"
                    title={task.completed ? 'Mark incomplete' : 'Mark completed'}
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 hover:text-slate-300" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className={`text-xs sm:text-sm font-medium transition-all truncate ${
                      task.completed ? 'line-through text-slate-500' : 'text-slate-100'
                    }`}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${getCategoryColor(task.category)}`}>
                        {task.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${getPriorityColor(task.priority)}`}>
                        {task.priority} Priority
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
                        • {task.createdAt}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Delete task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Bottom Feature Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
            <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Architecture</span>
            <span className="text-xs font-bold text-white font-mono">React Hooks (State)</span>
          </div>
          <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
            <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Persistence</span>
            <span className="text-xs font-bold text-cyan-400 font-mono">LocalStorage API</span>
          </div>
          <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
            <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Categorization</span>
            <span className="text-xs font-bold text-purple-400 font-mono">Priority Tiers</span>
          </div>
          <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
            <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Responsiveness</span>
            <span className="text-xs font-bold text-emerald-400 font-mono">100% Mobile Ready</span>
          </div>
        </div>

      </div>

    </div>
  );
}
