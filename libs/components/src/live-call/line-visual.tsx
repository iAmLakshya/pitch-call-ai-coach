'use client';
import { useEffect, useRef, useState } from 'react';

const AudioVisualizer = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [hasPermission, setHasPermission] = useState(null);
  const [error, setError] = useState(null);
  const canvasRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);

  // Ensure we draw a centered line on component initial load and when stopping recording
  const drawCenteredLine = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerY = height / 2;

    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.strokeStyle = '#4a90e2';
    ctx.lineWidth = 3;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#4a90e2';
    ctx.stroke();
  };

  // Initialize with centered line and redraw when isRecording changes
  useEffect(() => {
    if (!isRecording) {
      drawCenteredLine();
    }
  }, [isRecording]);

  // Initial drawing of centered line on component mount
  useEffect(() => {
    drawCenteredLine();

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Create audio context and analyzer
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.92; // Increased smoothing for longer animation duration

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      // Store references
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      dataArrayRef.current = dataArray;
      sourceRef.current = source;

      setIsRecording(true);
      setHasPermission(true);

      // Start the visualization
      drawVisualizer();
    } catch (err) {
      console.error('Error accessing microphone:', err);
      setError(
        'Could not access your microphone. Please give permission and try again.'
      );
      setHasPermission(false);
    }
  };

  const stopRecording = () => {
    if (sourceRef.current) {
      sourceRef.current.disconnect();
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    setIsRecording(false);
  };

  const drawVisualizer = () => {
    if (!canvasRef.current || !analyserRef.current || !dataArrayRef.current)
      return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const centerY = height / 2;
    const analyser = analyserRef.current;
    const dataArray = dataArrayRef.current;

    // Get the time domain data
    analyser.getByteTimeDomainData(dataArray);

    // Clear the canvas and prepare for drawing
    ctx.clearRect(0, 0, width, height);

    // Draw the waveform
    ctx.beginPath();
    ctx.lineWidth = 3; // Thicker line for better visibility
    ctx.strokeStyle = '#4a90e2';

    const sliceWidth = width / dataArray.length;
    let x = 0;

    // Filter factor to reduce frequencies (only use every Nth sample)
    const filterFactor = 8; // Higher values = smoother wave with less high frequencies
    const filteredLength = Math.floor(dataArray.length / filterFactor);

    for (let i = 0; i < filteredLength; i++) {
      // Sample points with spacing to reduce frequencies
      const samplePoint = i * filterFactor;
      const v = dataArray[samplePoint] / 128.0; // Convert to range of -1 to 1
      const y = v * (height / 3) + centerY; // Reduced amplitude from height/2 to height/3

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }

      x += sliceWidth * filterFactor;
    }

    // Ensure the line extends to the end of the canvas
    if (x < width) {
      ctx.lineTo(width, centerY);
    }

    ctx.stroke();

    // Enhanced glow effect for smoother appearance
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#4a90e2';

    // Draw a second, fading wave for persistence effect
    const prevDataArray = dataArrayRef.current.slice();
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(74, 144, 226, 0.3)'; // Transparent blue
    ctx.lineWidth = 3;

    x = 0;
    for (let i = 0; i < filteredLength; i++) {
      const samplePoint = i * filterFactor;
      const v = prevDataArray[samplePoint] / 128.0;
      const y = v * (height / 3) * 1.1 + centerY; // Slightly larger echo, reduced amplitude

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }

      x += sliceWidth * filterFactor;
    }

    // Ensure the echo line extends to the end of the canvas
    if (x < width) {
      ctx.lineTo(width, centerY);
    }

    ctx.stroke();

    // Continue the animation loop
    animationRef.current = requestAnimationFrame(drawVisualizer);
  };

  useEffect(() => {
    startRecording();
    return () => {
      stopRecording();
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      //   width={800}
      //   height={200}
      className="w-full h-32  rounded-lg"
    />
  );
};

export default AudioVisualizer;
