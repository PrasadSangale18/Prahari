import { useState, useRef, useEffect, useCallback } from 'react';
import { useSafety } from '../context/SafetyContext';

export interface UseSpeechToTextOptions {
  onTranscript: (text: string) => void;
  lang?: string;
}

export const useSpeechToText = ({ onTranscript, lang = 'en-US' }: UseSpeechToTextOptions) => {
  const [isRecording, setIsRecording] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const shouldKeepListeningRef = useRef<boolean>(false);
  const { addToast } = useSafety();

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
    }
  }, []);

  const stopRecording = useCallback(() => {
    shouldKeepListeningRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsRecording(false);
    setInterimText('');
  }, []);

  const startRecording = useCallback(async () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      addToast(
        'Speech Recognition Unavailable',
        'Your browser does not support Voice-to-Text. Please use Chrome, Edge, or Safari.',
        'warning'
      );
      return;
    }

    // Attempt to prompt for audio permission explicitly first
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Immediately release tracks after confirming permission
        stream.getTracks().forEach(track => track.stop());
      } catch (mediaErr: any) {
        console.warn('Microphone permission check warning:', mediaErr);
        if (mediaErr.name === 'NotAllowedError' || mediaErr.name === 'PermissionDeniedError') {
          addToast(
            'Microphone Blocked',
            'Permission was denied. Please click the icon in your browser URL bar to allow microphone access.',
            'error'
          );
          return;
        } else if (mediaErr.name === 'NotFoundError' || mediaErr.name === 'DevicesNotFoundError') {
          addToast(
            'Microphone Not Found',
            'No microphone was detected. Please plug in or enable a microphone.',
            'error'
          );
          return;
        }
      }
    }

    try {
      // Abort any existing recognition instance
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }

      const recognition = new SpeechRecognition();
      recognition.lang = lang;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsRecording(true);
        shouldKeepListeningRef.current = true;
        addToast(
          'Microphone Listening',
          'Voice-to-Text is active. Speak clearly into your microphone...',
          'info'
        );
      };

      recognition.onresult = (event: any) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptChunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            const trimmed = transcriptChunk.trim();
            if (trimmed) {
              onTranscript(trimmed);
            }
          } else {
            interim += transcriptChunk;
          }
        }
        setInterimText(interim);
      };

      recognition.onerror = (event: any) => {
        console.warn('SpeechRecognition error:', event.error);
        if (event.error === 'not-allowed') {
          addToast(
            'Microphone Blocked',
            'Permission denied. Please allow microphone access in your browser address bar.',
            'error'
          );
          stopRecording();
        } else if (event.error === 'audio-capture') {
          addToast(
            'Microphone Muted / Offline',
            'No audio input received. Please ensure your microphone is unmuted (check hardware mute key).',
            'error'
          );
          stopRecording();
        } else if (event.error === 'network') {
          addToast(
            'Speech Recognition Network Error',
            'Speech service timed out. Check your internet connection.',
            'warning'
          );
          stopRecording();
        } else if (event.error === 'no-speech') {
          // If no speech is heard during a pause, continuous recognition can keep going
        }
      };

      recognition.onend = () => {
        // If user didn't explicitly stop, restart for continuous dictation
        if (shouldKeepListeningRef.current) {
          try {
            recognition.start();
            return;
          } catch {}
        }
        setIsRecording(false);
        setInterimText('');
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.error('Failed to start speech recognition:', err);
      setIsRecording(false);
      addToast(
        'Voice Recording Failed',
        err?.message || 'Could not start speech recognition.',
        'error'
      );
    }
  }, [addToast, lang, onTranscript, stopRecording]);

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      stopRecording();
      addToast('Voice Dictation Finished', 'Your voice input has been added.', 'success');
    } else {
      startRecording();
    }
  }, [isRecording, startRecording, stopRecording, addToast]);

  useEffect(() => {
    return () => {
      shouldKeepListeningRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, []);

  return {
    isRecording,
    interimText,
    isSupported,
    startRecording,
    stopRecording,
    toggleRecording
  };
};
