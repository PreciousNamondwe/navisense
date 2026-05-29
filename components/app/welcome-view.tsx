import { Button } from '@/components/ui/button';
import { Mic } from 'lucide-react';

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  return (
    <div ref={ref} className="relative min-h-[60vh] flex flex-col justify-between py-8">
      <section className="bg-background flex flex-col items-center justify-center text-center px-4 my-auto">

        {/* --- AURA CIRCULAR HEARTBEAT BUTTON --- */}
        <div className="relative flex items-center justify-center size-48">
          
          {/* Outer Pulsing Aura Ring 1 */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-orange-500 via-pink-600 to-indigo-500 opacity-40 animate-ping [animation-duration:2s]" />
          
          {/* Outer Pulsing Aura Ring 2 (Staggered Heartbeat) */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-orange-500 via-pink-600 to-indigo-500 opacity-25 animate-ping [animation-duration:2s] [animation-delay:0.5s]" />
          
          {/* Soft Constant Ambient Blur Container */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-orange-400 via-pink-500 to-purple-600 blur-xl opacity-60 group-hover:opacity-80 transition duration-1000" />

          {/* Core Clickable Circular Button Component */}
          <Button
            onClick={onStartCall}
            className="relative size-40 rounded-full flex flex-col items-center justify-center text-center p-4 gap-1
              bg-gradient-to-tr from-orange-500 via-pink-500 via-purple-600 to-indigo-500 hover:from-orange-600 hover:via-pink-600 hover:to-indigo-600
              text-white border-none shadow-[0_0_30px_rgba(236,72,153,0.5)] 
              transform hover:scale-105 active:scale-95 transition-all duration-300 group cursor-default"
          >
            <div className="absolute inset-0.5 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-100" />
            
            {/* Upscaled Microphone Icon */}
            <Mic className="h-12 w-12 animate-pulse relative z-10 text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.6)]" />
            
            <span className="text-[11px] font-bold uppercase tracking-widest relative z-10 leading-tight max-w-[120px] text-white drop-shadow-sm mt-1">
              {startButtonText || "Start Guidance"}
            </span>
          </Button>
        </div>
      </section>
    </div>
  );
};