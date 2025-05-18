import { useCallback, useEffect, useState } from 'react';

// Custom hook to manage audio permissions
export const useAudioPermission = () => {
  const [permissionState, setPermissionState] = useState({
    granted: false,
    denied: false,
    requested: false,
    error: null,
    loading: true,
  });

  const [showPermissionModal, setShowPermissionModal] = useState(false);

  const checkInitialPermissions = useCallback(async () => {
    try {
      // Check if the permissions API is available
      if (navigator.permissions) {
        const result = await navigator.permissions.query({
          name: 'microphone' as any, // TODO: fix this,  Type '"microphone"' is not assignable to type 'PermissionName' in build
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

        // Listen for permission changes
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

        setPermissionState((prev) => ({ ...prev, loading: false }));
      }
    } catch (error: any) {
      console.error('Error checking microphone permissions:', error);
      setPermissionState((prev) => ({
        ...prev,
        error: error?.message,
      }));
    }
  }, []);

  // Check if audio permissions are already granted
  useEffect(() => {
    checkInitialPermissions();
  }, []);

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
