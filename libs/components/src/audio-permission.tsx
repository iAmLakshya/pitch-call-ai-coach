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
import { ChevronRight } from 'lucide-react';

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
