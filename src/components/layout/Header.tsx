'use client';

import { Bell, UserCircle } from 'lucide-react';
import { useCameraStore } from '@/store/camera-store';

export function Header() {
  const { isConnected } = useCameraStore();

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center">
        <h2 className="text-xl font-semibold text-slate-50 md:hidden">Daily Wise</h2>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          <span className="text-sm font-medium text-slate-300">
            {isConnected ? 'System Active' : 'Disconnected'}
          </span>
        </div>
        
        <button className="text-slate-400 hover:text-cyan-400 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        
        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-cyan-500 transition-colors">
            <UserCircle className="w-5 h-5 text-slate-400 group-hover:text-cyan-400" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-slate-200">Admin</p>
            <p className="text-xs text-slate-500">Operator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
