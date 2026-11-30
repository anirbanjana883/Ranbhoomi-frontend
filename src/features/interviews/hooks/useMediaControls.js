import { useState } from 'react';
export default function useMediaControls(localStream) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const toggleMute = () => {
    if (!localStream) return;
    localStream.getAudioTracks().forEach(track => {
      track.enabled = isMuted;
    });
    setIsMuted(value => !value);
  };
  const toggleVideo = () => {
    if (!localStream) return;
    localStream.getVideoTracks().forEach(track => {
      track.enabled = isVideoOff;
    });
    setIsVideoOff(value => !value);
  };
  return {
    isMuted,
    isVideoOff,
    setIsMuted,
    setIsVideoOff,
    toggleMute,
    toggleVideo
  };
}
