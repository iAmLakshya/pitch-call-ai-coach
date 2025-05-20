'use client';
import { Button } from '@/ui/button';
import { XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export const UpgradeToPremiumBanner = () => {
  const [visible, setVisible] = useState(true);
  const handleClose = () => {
    setVisible(false);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('testUpgradeToPremiumBanner', 'false');
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const testUpgradeToPremiumBanner = window.localStorage.getItem(
        'testUpgradeToPremiumBanner'
      );
      if (testUpgradeToPremiumBanner === 'false') {
        setVisible(false);
      }
    }
  }, []);
  if (!visible) return null;
  return (
    <div className="bg-primary p-4 lg:p-6 rounded-lg text-white flex gap-4 relative pr-36 overflow-clip">
      <button
        className="absolute right-0 top-0 p-4 cursor-pointer hover:text-gray-200"
        onClick={handleClose}
      >
        <XIcon />
      </button>
      <div className="flex-1">
        <p className="font-semibold md:text-lg">pitchto.vc Premium</p>
        <p className="text-sm mt-1 text-gray-100">
          Go premium for more sessions and faster growth.
        </p>
        <Button className="mt-4 bg-[#4285F4] hover:bg-blue-500">
          Coming Soon
        </Button>
      </div>
      <div
        className="absolute right-0 -bottom-5 h-full w-36 lg:w-100 bg-contain bg-no-repeat bg-bottom-right -m-4"
        style={{
          backgroundImage: 'url(/assets/crown.png)',
        }}
      ></div>
    </div>
  );
};
