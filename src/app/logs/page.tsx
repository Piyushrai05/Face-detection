export default function LogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-50">Detection Logs</h1>
        <p className="text-slate-400 mt-1">Historical records of face detection events.</p>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-800/50 text-xs uppercase text-slate-300">
            <tr>
              <th className="px-6 py-4 font-medium">Timestamp</th>
              <th className="px-6 py-4 font-medium">Camera ID</th>
              <th className="px-6 py-4 font-medium">Faces Detected</th>
              <th className="px-6 py-4 font-medium">Avg Confidence</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {/* Placeholder rows */}
            <tr className="hover:bg-slate-800/30 transition-colors">
              <td className="px-6 py-4">2026-04-29 14:30:00</td>
              <td className="px-6 py-4">Cam_Front_01</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold text-xs">2</span>
              </td>
              <td className="px-6 py-4">94%</td>
              <td className="px-6 py-4">
                <span className="px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-400 rounded-full">Logged</span>
              </td>
            </tr>
            <tr className="hover:bg-slate-800/30 transition-colors">
              <td className="px-6 py-4">2026-04-29 14:35:12</td>
              <td className="px-6 py-4">Cam_Back_02</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold text-xs">1</span>
              </td>
              <td className="px-6 py-4">88%</td>
              <td className="px-6 py-4">
                <span className="px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-400 rounded-full">Logged</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
