import { useAudioPermission } from '@/hooks/use-audio-permission';
import { useLiveCallSession } from '@/hooks/use-live-call-session';
import { formatTime } from '@/utils/format-time';
import { useCallback, useEffect, useRef, useState } from 'react';

export const LiveCallTimer = () => {
  const { permissionState } = useAudioPermission();
  const { status } = useLiveCallSession();
  const [start, setStart] = useState<number>(Date.now());
  const [timeElapsed, setTimeElapsed] = useState<number>(0);
  const [clockInterval, setClockInterval] = useState<NodeJS.Timer>();
  const audioRef = useRef<HTMLAudioElement>(null);

  const playRingTone = useCallback(async () => {
    await audioRef.current?.play?.();
  }, []);

  const endRingTone = useCallback(() => {
    audioRef.current?.pause?.();
    if (audioRef.current?.currentTime) audioRef.current.currentTime = 0;
  }, []);

  useEffect(() => {
    if (status.connecting && permissionState.granted) {
      playRingTone();
    } else if (status.disconnected || status.botReady) {
      endRingTone();
      if (status.disconnected) clearInterval(clockInterval);
      if (status.botReady) setStart(Date.now());
    }
  }, [status, permissionState]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeElapsed((Date.now() - start) / 1000);
    }, 1000);
    setClockInterval(interval);
    return () => {
      clearInterval(interval);
    };
  }, []);
  return (
    <>
      <p
        className={`text-lg mt-2 text-gray-100 ${
          status.connecting ? 'animate-pulse' : ''
        }`}
      >
        {(status.connecting || !status?.botReady) && !status.disconnected
          ? 'Connecting...'
          : ''}
        {status.disconnected && !status.connecting ? 'Call Ended' : ''}
        {status.botReady && status.connected ? formatTime(timeElapsed) : ''}
      </p>
      <audio
        ref={audioRef}
        src="/assets/phone-in-ear-ring.mp3"
        playsInline
        loop
        className="hidden"
      />
    </>
  );
};
