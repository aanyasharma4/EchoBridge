import { useEffect, useRef, useState } from "react";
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
    setIsListening,
    announce,
  } = useAccessibility();

  const recognitionRef = useRef(null);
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

    recognition.onstart = () => {
      setIsListening(true);
      setStatus("Listening for commands...");
    };

    recognition.onend = () => {
        setIsListening(false);

        if (voiceEnabled) {
            setStatus("Restarting voice navigation...");

            setTimeout(() => {
                if (recognitionRef.current === recognition) {
                    try {
                        recognition.start();
                        } catch (error) {
                 console.log("Recognition restart:", error.message);
                    }
                }
            }, 500);
        } else {
            setStatus("");
             }
    };

    recognition.onerror = (event) => {
      setStatus(`Voice recognition error: ${event.error}`);
    };

    recognition.onresult = (event) => {
      const result =
        event.results[event.results.length - 1][0].transcript
          .toLowerCase()
          .trim();

      const matchedCommand = commands.find((command) =>
        command.phrases.some((phrase) => result.includes(phrase))
      );

      if (matchedCommand) {
        announce(`Opening ${matchedCommand.target.replace("/", "") || "home"}`);

        window.location.href = matchedCommand.target;
      } else {
        setStatus(`Command not recognised: ${result}`);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, [voiceEnabled, setIsListening, announce]);

  useEffect(() => {
    const recognition = recognitionRef.current;

    if (!recognition) return;

    if (voiceEnabled) {
      try {
        recognition.start();
      } catch {
        // Recognition may already be active.
      }
    } else {
      recognition.stop();
      setStatus("");
    }
  }, [voiceEnabled]);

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