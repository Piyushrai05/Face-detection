'use client';

import { useEffect, useRef } from 'react';
import { useCameraStore } from '@/store/camera-store';
import { useVisionStore } from '@/store/vision-store';
import { BoundingBoxOverlay } from './BoundingBoxOverlay';

export function VideoStream() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  
  const { setConnected } = useCameraStore();
  const { setDetections, clearDetections } = useVisionStore();

  useEffect(() => {
    let animationFrameId: number;
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        // Connect WebSocket
        wsRef.current = new WebSocket('ws://localhost:8000/api/v1/detect/ws/feed/cam1');
        
        wsRef.current.onopen = () => {
          setConnected(true);
        };
        
        wsRef.current.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.faces) {
              setDetections(data.faces);
            }
          } catch (e) {
            console.error('Error parsing WS message', e);
          }
        };

        wsRef.current.onclose = () => {
          setConnected(false);
          clearDetections();
        };

        // Frame capture loop
        const captureFrame = () => {
          if (videoRef.current && canvasRef.current && wsRef.current?.readyState === WebSocket.OPEN) {
            const ctx = canvasRef.current.getContext('2d');
            if (ctx) {
              ctx.drawImage(videoRef.current, 0, 0, 640, 480);
              canvasRef.current.toBlob((blob) => {
                if (blob && wsRef.current?.readyState === WebSocket.OPEN) {
                  wsRef.current.send(blob);
                }
              }, 'image/jpeg', 0.5);
            }
          }
          // Throttle slightly to avoid overloading backend (e.g., 10 fps)
          setTimeout(() => {
            animationFrameId = requestAnimationFrame(captureFrame);
          }, 100);
        };
        
        captureFrame();
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    };

    startCamera();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [setConnected, setDetections, clearDetections]);

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-auto"
      />
      {/* Hidden canvas for capturing frames */}
      <canvas ref={canvasRef} width={640} height={480} className="hidden" />
      
      {/* Overlay for drawing bounding boxes */}
      <BoundingBoxOverlay />
    </div>
  );
}
