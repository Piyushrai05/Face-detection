export default function BatchPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-50">Batch Processing</h1>
        <p className="text-slate-400 mt-1">Upload static images for bulk face detection.</p>
      </div>
      
      <div className="border-2 border-dashed border-slate-700 rounded-xl p-12 text-center hover:bg-slate-900/50 transition-colors cursor-pointer group">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
          <svg className="w-8 h-8 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-200">Drag and drop images here</h3>
        <p className="text-sm text-slate-500 mt-2">or click to browse from your computer</p>
      </div>
    </div>
  );
}
