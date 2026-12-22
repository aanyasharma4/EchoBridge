import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAccessibility } from "../context/AccessibilityContext";

const commands = [
  {
    phrases: ["open communication", "go to communication"],
    target: "/communication",
  },
  {
    phrases: ["open community", "go to community"],
    target: "/community",
  },
  {
    phrases: ["open courses", "go to courses"],
    target: "/courses",
  },
  {
    phrases: [
      "open opportunity",
      "open opportunities",
      "go to opportunity",
    ],
    target: "/opportunity",
  },
  {
    phrases: ["go home", "open home", "go to home"],
    target: "/",
  },
];

function VoiceNavigation() {
  const {
    voiceEnabled,
    setVoiceEnabled,
    setIsListening,
    announce,
  } = useAccessibility();

  const navigate = useNavigate();

  const recognitionRef = useRef(null);
  const restartTimerRef = useRef(null);
  const voiceEnabledRef = useRef(voiceEnabled);
  const isStartingRef = useRef(false);

  // Keep the latest functions available without recreating recognition.
  const navigateRef = useRef(navigate);
  const announceRef = useRef(announce);

  navigateRef.current = navigate;
  announceRef.current = announce;
  voiceEnabledRef.current = voiceEnabled;

  const [status, setStatus] = useState("");

  // Create speech recognition.
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus("Voice navigation is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognitionRef.current = recognition;

    const startRecognition = () => {
      if (!voiceEnabledRef.current) return;

      if (isStartingRef.current) return;

      isStartingRef.current = true;

      try {
        recognition.start();
      } catch (error) {
        isStartingRef.current = false;
        setStatus("Microphone restart failed.");
      }
    };

    recognition.onstart = () => {
      isStartingRef.current = true;

      setIsListening(true);
      setStatus("Listening for commands...");
    };

    recognition.onend = () => {
      isStartingRef.current = false;
      setIsListening(false);

      if (
        voiceEnabledRef.current &&
        recognitionRef.current === recognition
      ) {
        setStatus("Microphone stopped. Reconnecting...");

        if (restartTimerRef.current) {
          clearTimeout(restartTimerRef.current);
        }

        restartTimerRef.current = setTimeout(() => {
          if (
            voiceEnabledRef.current &&
            recognitionRef.current === recognition
          ) {
            startRecognition();
          }
        }, 700);
      } else {
        setStatus("");
      }
    };

    recognition.onerror = (event) => {
      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        setStatus("Microphone permission denied.");
        setVoiceEnabled(false);
      } else if (event.error !== "aborted") {
        setStatus(`Voice recognition error: ${event.error}`);
      }
    };

    recognition.onresult = (event) => {
      const result =
        event.results[event.results.length - 1][0].transcript
          .toLowerCase()
          .trim();

      const matchedCommand = commands.find((command) =>
        command.phrases.some((phrase) =>
          result.includes(phrase)
        )
      );

      if (matchedCommand) {
        const target = matchedCommand.target;

        announceRef.current(
          `Opening ${target.replace("/", "") || "home"}`
        );

        navigateRef.current(target);
      } else {
        setStatus(`Command not recognised: ${result}`);
      }
    };

    // Cleanup when the component is removed.
    return () => {
      if (restartTimerRef.current) {
        clearTimeout(restartTimerRef.current);
      }

      recognition.onstart = null;
      recognition.onend = null;
      recognition.onresult = null;
      recognition.onerror = null;

      recognition.stop();

      recognitionRef.current = null;
      isStartingRef.current = false;

      setIsListening(false);
    };
  }, [setIsListening, setVoiceEnabled]);

  // Start and stop recognition when the user changes the setting.
  useEffect(() => {
    const recognition = recognitionRef.current;

    if (!recognition) return;

    if (voiceEnabled) {
      setStatus("Starting microphone...");

      if (isStartingRef.current) return;

      isStartingRef.current = true;

      try {
        recognition.start();
      } catch (error) {
        isStartingRef.current = false;
        setStatus("Microphone failed to start.");
      }
    } else {
      if (restartTimerRef.current) {
        clearTimeout(restartTimerRef.current);
        restartTimerRef.current = null;
      }

      isStartingRef.current = false;

      recognition.stop();

      setIsListening(false);
      setStatus("");
    }
  }, [voiceEnabled, setIsListening]);

  return (
    <div className="voice-status" aria-live="polite">
      {voiceEnabled && (
        <p>
          🎙️ {status || "Voice navigation enabled"}
        </p>
      )}
    </div>
  );
}

export default VoiceNavigation;
