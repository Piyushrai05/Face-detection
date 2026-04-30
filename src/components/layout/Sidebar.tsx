import Link from 'next/link';
import { Camera, Settings, History, LayoutDashboard } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <Camera className="w-6 h-6 text-cyan-500 mr-3" />
        <span className="text-xl font-bold text-slate-50 tracking-tight">Daily Wise</span>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-2">
        <Link href="/" className="flex items-center px-4 py-3 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors group">
          <LayoutDashboard className="w-5 h-5 mr-3 group-hover:text-cyan-400" />
          Live Feed
        </Link>
        <Link href="/batch" className="flex items-center px-4 py-3 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors group">
          <Camera className="w-5 h-5 mr-3 group-hover:text-cyan-400" />
          Batch Upload
        </Link>
        <Link href="/logs" className="flex items-center px-4 py-3 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors group">
          <History className="w-5 h-5 mr-3 group-hover:text-cyan-400" />
          Detection Logs
        </Link>
      </nav>
      
      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center w-full px-4 py-3 text-slate-300 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors group">
          <Settings className="w-5 h-5 mr-3 group-hover:text-cyan-400" />
          Settings
        </button>
      </div>
    </aside>
  );
}
