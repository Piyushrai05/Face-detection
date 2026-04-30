'use client';

import { useVisionStore } from '@/store/vision-store';

export function BoundingBoxOverlay() {
  const { detections } = useVisionStore();

  return (
    <div className="absolute inset-0 pointer-events-none">
      {detections.map((box, index) => {
        // Calculate percentages based on 640x480 video source
        // Adjust these depending on the actual video feed aspect ratio handling
        const top = `${(box.y / 480) * 100}%`;
        const left = `${(box.x / 640) * 100}%`;
        const width = `${(box.width / 640) * 100}%`;
        const height = `${(box.height / 480) * 100}%`;

        return (
          <div
            key={index}
            className="absolute border-2 border-green-500 bg-green-500/10 shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all duration-75"
            style={{
              top,
              left,
              width,
              height,
            }}
          >
            <div className="absolute -top-6 left-0 bg-green-500 text-slate-950 text-xs font-bold px-2 py-0.5 rounded-t-sm whitespace-nowrap">
              Face {Math.round(box.confidence * 100)}%
            </div>
          </div>
        );
      })}
    </div>
  );
}
