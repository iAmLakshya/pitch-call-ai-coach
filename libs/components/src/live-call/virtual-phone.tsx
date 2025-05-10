import { useIsMobile } from '@/hooks/use-mobile';

interface VirtualPhoneProps {
  children: React.ReactElement<any>;
}
export const VirtualPhone = ({ children }: VirtualPhoneProps) => {
  const isMobile = useIsMobile();
  if (isMobile) {
    // Mobile: render fullscreen content
    return (
      <div className="w-full h-[100vh] overflow-hidden z-10 fixed top-0 left-0 ">
        {children}
      </div>
    );
  }

  // Desktop: render content inside iPhone mockup
  return (
    <div className="w-[calc(93vh/2)] h-[93vh] min-h-[800px] min-w-[400px] rounded-[2.5rem] bg-black shadow-2xl p-1 relative">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-xl z-10"></div>

      {/* Screen */}
      <div className="w-full h-full bg-white rounded-[2.3rem] overflow-hidden">
        {children}
      </div>
    </div>
  );
};
