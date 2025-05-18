import { useCallback, useEffect, useState } from 'react';

// Custom hook to manage audio permissions with iOS Chrome support
export const useAudioPermission = () => {
  const [permissionState, setPermissionState] = useState({
    granted: false,
    denied: false,
    requested: false,
    error: null,
    loading: true,
  });

  const [showPermissionModal, setShowPermissionModal] = useState(false);

  // Check if running on iOS
  const isIOS = useCallback(() => {
    return (
      /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
    );
  }, []);

  // Check if we have permission by actually trying to access the microphone
  const checkPermissionByAccess = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // If we get here, permission was granted
      setPermissionState((prev) => ({
        ...prev,
        granted: true,
        denied: false,
        requested: true,
        error: null,
        loading: false,
      }));

      // Stop all tracks to release the microphone
      stream.getTracks().forEach((track) => track.stop());

      return true;
    } catch (error: any) {
      // On iOS, permission might be denied but we might not get a clear error
      setPermissionState((prev) => ({
        ...prev,
        granted: false,
        denied: true,
        requested: true,
        error: error?.message || 'Permission denied',
        loading: false,
      }));

      return false;
    }
  }, []);

  const checkInitialPermissions = useCallback(async () => {
    try {
      // For iOS, we'll try direct access first
      if (isIOS()) {
        return await checkPermissionByAccess();
      }

      // For other browsers, use the permissions API if available
      if (navigator.permissions) {
        const result = await navigator.permissions.query({
          name: 'microphone' as any,
        });

        if (result.state === 'granted') {
          setPermissionState({
            granted: true,
            denied: false,
            requested: true,
            error: null,
            loading: false,
          });
        } else if (result.state === 'denied') {
          setPermissionState({
            granted: false,
            denied: true,
            requested: true,
            error: null,
            loading: false,
          });
        } else {
          // In prompt state (neither granted nor denied yet)
          setPermissionState({
            granted: false,
            denied: false,
            requested: false,
            error: null,
            loading: false,
          });
        }

        // Listen for permission changes (works on desktop browsers)
        result.addEventListener('change', () => {
          if (result.state === 'granted') {
            setPermissionState((prev) => ({
              ...prev,
              granted: true,
              denied: false,
              requested: true,
            }));
            setShowPermissionModal(false);
          } else if (result.state === 'denied') {
            setPermissionState((prev) => ({
              ...prev,
              granted: false,
              denied: true,
              requested: true,
            }));
          }
        });
      } else {
        // Fallback for browsers without permissions API
        await checkPermissionByAccess();
      }
    } catch (error: any) {
      console.error('Error checking microphone permissions:', error);
      setPermissionState((prev) => ({
        ...prev,
        error: error?.message,
        loading: false,
      }));

      // On error, try the direct access method as fallback
      if (!isIOS()) {
        await checkPermissionByAccess();
      }
    } finally {
      setPermissionState((prev) => ({ ...prev, loading: false }));
    }
  }, [checkPermissionByAccess, isIOS]);

  // Check if audio permissions are already granted on mount
  useEffect(() => {
    checkInitialPermissions();
  }, [checkInitialPermissions]);

  // Function to request microphone permission
  const requestPermission = async () => {
    try {
      setPermissionState((prev) => ({
        ...prev,
        requested: true,
      }));

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // If we get here, permission was granted
      setPermissionState({
        granted: true,
        denied: false,
        requested: true,
        error: null,
        loading: false,
      });

      // Stop all tracks to release the microphone
      stream.getTracks().forEach((track) => track.stop());

      // For iOS, verify permission again after a short delay
      if (isIOS()) {
        setTimeout(() => {
          checkPermissionByAccess();
        }, 500);
      }

      return true;
    } catch (error: any) {
      console.error('Error requesting microphone permission:', error);

      setPermissionState({
        granted: false,
        denied: true,
        requested: true,
        error: error?.message,
        loading: false,
      });

      return false;
    } finally {
      setShowPermissionModal(false);
    }
  };

  // Function to show the permission modal
  const showRequestModal = () => {
    if (!permissionState.granted && !permissionState.denied) {
      setShowPermissionModal(true);
    }
    return permissionState.granted;
  };

  // Return the permissionState, request function, and modal state
  return {
    permissionState,
    requestPermission,
    showRequestModal,
    showPermissionModal,
    setShowPermissionModal,
    checkInitialPermissions,
  };
};
