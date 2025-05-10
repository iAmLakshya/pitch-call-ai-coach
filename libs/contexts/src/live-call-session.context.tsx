'use client';
import { useAudioPermission } from '@/hooks/use-audio-permission';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/ui/alert-dialog';
import { getRTVIClient } from '@/utils/rtvi-client';
import { RTVIClient } from '@pipecat-ai/client-js';
import { RTVIClientProvider } from '@pipecat-ai/client-react';
import { ChevronRight } from 'lucide-react';
import {
  createContext,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from 'react';

interface LiveCallSessionStatus {
  disconnected: boolean;
  connecting: boolean;
  connected: boolean;
  pending: boolean;
  botConnected: boolean;
  botReady: boolean;
}
interface LiveCallSessionContextProps {
  rtviClient: RTVIClient | null;
  disconnect: () => void;
  connect: () => void;
  setStatus: Dispatch<SetStateAction<LiveCallSessionStatus>>;
  status: LiveCallSessionStatus;
  transcriptionVisible: boolean;
  toggleTranscription: () => void;
}
export const LiveCallSessionContext =
  createContext<LiveCallSessionContextProps>({
    rtviClient: null,
    disconnect: () => {
      return;
    },
    connect: () => {
      return;
    },
    setStatus: () => {
      return;
    },
    status: {
      disconnected: false,
      connecting: false,
      connected: false,
      pending: false,
      botConnected: false,
      botReady: false,
    },
    transcriptionVisible: true,
    toggleTranscription: () => {
      return;
    },
  });

interface LiveCallSessionProviderProps {
  children: React.ReactElement<any>;
  callId: string;
  autoJoin?: boolean;
}
export const LiveCallSessionProvider = ({
  callId,
  children,
  autoJoin = false,
}: LiveCallSessionProviderProps) => {
  const [rtviClient, setRtviClient] = useState<RTVIClient | null>(null);
  const [status, setStatus] = useState<LiveCallSessionStatus>({
    disconnected: false,
    connecting: false,
    connected: false,
    pending: true,
    botConnected: false,
    botReady: false,
  });
  const [transcriptionVisible, setTranscriptionVisible] = useState(true);

  const { showPermissionModal, setShowPermissionModal, permissionState } =
    useAudioPermission();

  const toggleTranscription = () => {
    setTranscriptionVisible(!transcriptionVisible);
  };
  const disconnect = async () => {
    if (!rtviClient || !rtviClient.connected) return;
    console.debug('Disconnecting ...');
    await rtviClient.disconnect();
    setRtviClient(null);
    console.debug('Disconnected, Client destroyed ...');

    setStatus((prev) => ({
      ...prev,
      disconnected: true,
      connecting: false,
      connected: false,
    }));
  };

  const connect = async () => {
    if (!rtviClient) return;
    if (rtviClient.connected) return;
    if (!permissionState.granted) {
      return;
    }
    try {
      console.debug('Connecting...');
      setStatus((prev) => ({
        ...prev,
        connecting: true,
      }));
      await rtviClient.connect();
      console.log('Connected');
      setStatus((prev) => ({
        ...prev,
        disconnected: false,
        connected: true,
        connecting: false,
        pending: false,
      }));
    } catch (e) {
      console.error('Error connecting:', e);
      setStatus((prev) => ({
        ...prev,
        connecting: false,
        pending: true,
        connected: false,
        disconnected: true,
        botConnected: false,
      }));
    }
  };

  useEffect(() => {
    if (!callId) {
      return;
    }
    const client = getRTVIClient(callId);
    setRtviClient(client);
    console.debug('Client created');
  }, [callId]);

  useEffect(() => {
    return () => {
      console.debug('Unmounting session ...');
      disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (autoJoin && rtviClient && !(status.connecting || status.connected)) {
      console.debug('Auto joining...');
      connect();
    }
  }, [autoJoin, rtviClient, permissionState, status]);

  useEffect(() => {
    if (permissionState.loading) return;
    if (showPermissionModal && permissionState.granted) {
      setShowPermissionModal(false);
    } else if (!permissionState.granted) {
      setShowPermissionModal(true);
    }
  }, [permissionState, showPermissionModal]);

  return (
    <LiveCallSessionContext.Provider
      value={{
        rtviClient,
        disconnect,
        connect,
        setStatus,
        status,
        transcriptionVisible,
        toggleTranscription,
      }}
    >
      {rtviClient ? (
        <RTVIClientProvider client={rtviClient}>{children}</RTVIClientProvider>
      ) : (
        children
      )}
      <AudioPermissionModal
        open={showPermissionModal}
        onOpenChange={setShowPermissionModal}
      />
    </LiveCallSessionContext.Provider>
  );
};

interface AudioPermissionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export const AudioPermissionModal = ({
  open,
  onOpenChange,
}: AudioPermissionModalProps) => {
  const { requestPermission, permissionState } = useAudioPermission();
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Microphone Access Required</AlertDialogTitle>
          <AlertDialogDescription>
            To help you practice and analyze your pitch we need access to your
            microphone.
            {permissionState?.denied ? (
              <p className="bg-red-50 text-red-600 p-2.5 mt-2 rounded-md">
                Microphone access denied. Please enable it in your browser
                settings and refresh the page.
              </p>
            ) : (
              ' Please click "Allow Microphone Access" to continue and allow.'
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {!permissionState?.denied && !permissionState?.granted ? (
          <AlertDialogFooter>
            {/* <AlertDialogCancel>Cancel</AlertDialogCancel> */}
            <AlertDialogAction onClick={requestPermission}>
              Allow Microphone Access <ChevronRight />
            </AlertDialogAction>
          </AlertDialogFooter>
        ) : null}
      </AlertDialogContent>
    </AlertDialog>
  );
};
