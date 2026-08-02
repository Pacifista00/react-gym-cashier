import { ScanLine } from 'lucide-react';

export default function CameraScanner() {
    return (
        <div className="relative flex h-[350px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">

            {/* --- Animasi Scan Line --- */}
            <div className="absolute inset-0 z-0">
                <div className="animate-scan absolute left-0 h-1 w-full bg-orange-500 opacity-50 shadow-[0_0_15px_rgba(249,115,22,0.8)]" />
            </div>

            {/* --- Sudut-sudut (Corner Accents) --- */}
            <div className="absolute left-4 top-4 h-8 w-8 border-l-4 border-t-4 border-orange-500 rounded-tl-lg" />
            <div className="absolute right-4 top-4 h-8 w-8 border-r-4 border-t-4 border-orange-500 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 h-8 w-8 border-l-4 border-b-4 border-orange-500 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 h-8 w-8 border-r-4 border-b-4 border-orange-500 rounded-br-lg" />

            {/* --- Konten Utama --- */}
            <div className="relative z-10 text-center">
                <ScanLine size={60} className="mx-auto mb-3 text-orange-500 animate-pulse" />
                <p className="font-medium text-gray-600 dark:text-gray-300">
                    Area Kamera Scanner
                </p>
            </div>

            {/* --- CSS untuk Animasi (Bisa ditaruh di file CSS global atau di bawah ini) --- */}
            <style>{`
        @keyframes scan {
          0%, 100% { top: 0%; }
          50% { top: 100%; }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
        </div>
    );
}