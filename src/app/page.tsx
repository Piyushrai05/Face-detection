import { VideoStream } from '@/components/vision/VideoStream';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-50">Live Feed</h1>
        <p className="text-slate-400 mt-1">Monitor real-time face detection across connected cameras.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <VideoStream />
        </div>
        
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-slate-200 mb-4">Detection Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Total Faces Detected</span>
                <span className="text-xl font-bold text-cyan-400">0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Avg. Confidence</span>
                <span className="text-xl font-bold text-cyan-400">0%</span>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-slate-200 mb-4">Camera Controls</h3>
            <div className="space-y-4">
              {/* Sliders and controls will go here */}
              <p className="text-sm text-slate-500 italic">Settings active.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
