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
  const [status, setStatus] = useState("");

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

    recognition.onstart = () => {
      setIsListening(true);
      setStatus("Listening for commands...");
    };

    recognition.onend = () => {
      setIsListening(false);

      if (voiceEnabled && recognitionRef.current === recognition) {
        setStatus("Restarting voice navigation...");

        restartTimerRef.current = setTimeout(() => {
          if (recognitionRef.current === recognition) {
            try {
              recognition.start();
            } catch (error) {
              console.log("Recognition restart:", error.message);
            }
          }
        }, 700);
      } else {
        setStatus("");
      }
    };

    recognition.onerror = (event) => {
      setStatus(`Voice recognition error: ${event.error}`);

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        setVoiceEnabled(false);
      }
    };

        recognition.onresult = (event) => {
      const result =
        event.results[event.results.length - 1][0].transcript
          .toLowerCase()
          .trim();

      console.log("Voice command:", result);

      const matchedCommand = commands.find((command) =>
        command.phrases.some((phrase) => result.includes(phrase))
      );

      if (matchedCommand) {
        const target = matchedCommand.target;

        announce(
          `Opening ${target.replace("/", "") || "home"}`
        );

        navigate(target);
      } else {
        setStatus(`Command not recognised: ${result}`);
      }
    }; // Closes recognition.onresult

    return () => {
      if (restartTimerRef.current) {
        clearTimeout(restartTimerRef.current);
      }

      recognition.onend = null;
      recognition.stop();

      recognitionRef.current = null;
      setIsListening(false);
    };
  }, [
    voiceEnabled,
    setIsListening,
    setVoiceEnabled,
    announce,
    navigate,
  ]);

  useEffect(() => {
    const recognition = recognitionRef.current;

    if (!recognition) return;

    if (voiceEnabled) {
      try {
        recognition.start();
      } catch (error) {
        console.log("Recognition start:", error.message);
      }
    } else {
      if (restartTimerRef.current) {
        clearTimeout(restartTimerRef.current);
      }

      recognition.stop();
      setStatus("");
    }
  }, [voiceEnabled]);

  return (
    <div className="voice-status" aria-live="polite">
      {voiceEnabled && (
        <p>🎙️ {status || "Voice navigation enabled"}</p>
      )}
    </div>
  );
}

export default VoiceNavigation;