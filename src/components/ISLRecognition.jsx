import { useEffect, useRef, useState } from "react";

export default function ISLRecognition() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const candidateRef = useRef("");
  const countRef = useRef(0);

  const [prediction, setPrediction] = useState("Waiting...");
  const [confidence, setConfidence] = useState(0);
  const [status, setStatus] = useState("Starting camera...");

  useEffect(() => {
    let stream;
    let running = true;

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });

        if (!running) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        setStatus("Camera connected");
        processFrames();
      } catch (error) {
        setStatus("Camera access failed");
        console.error(error);
      }
    }

    async function processFrames() {
      while (running) {
        try {
          const video = videoRef.current;
          const canvas = canvasRef.current;

          if (!video || video.readyState < 2) {
            await new Promise((resolve) => setTimeout(resolve, 100));
            continue;
          }

          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;

          const ctx = canvas.getContext("2d");
          ctx.drawImage(video, 0, 0);

          const blob = await new Promise((resolve) =>
            canvas.toBlob(resolve, "image/jpeg", 0.8)
          );

          if (!blob) continue;

          const formData = new FormData();
          formData.append("file", blob, "frame.jpg");

          const response = await fetch(
            "http://127.0.0.1:8000/predict",
            {
              method: "POST",
              body: formData,
            }
          );

          const data = await response.json();

          if (data.status === "success") {
                const word = data.prediction;
                const score = data.confidence * 100;

                if (score >= 60) {
                if (candidateRef.current === word) {
                    countRef.current++;
                } else {
                candidateRef.current = word;
                countRef.current = 1;
                }

                if (countRef.current >= 3) {
                    setPrediction(word);
                    setConfidence(score);
                    setStatus("Sign recognised");
                }
            } else {
                candidateRef.current = "";
                countRef.current = 0;
                setStatus("Low confidence - please repeat the sign");
            }
        }
        } catch (error) {
          console.error("Prediction error:", error);
          setStatus("Prediction connection error");
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }

        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }

    startCamera();

    return () => {
      running = false;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="p-6 rounded-xl bg-white shadow-lg">
      <h2 className="text-2xl font-bold mb-4">
        EchoBridge ISL Recognition
      </h2>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full max-w-xl rounded-lg"
      />

      <canvas ref={canvasRef} hidden />

      <p className="mt-4 text-gray-600">{status}</p>

      <div className="mt-4 p-4 rounded-lg bg-blue-50">
        <p className="text-sm text-gray-600">Recognized Sign</p>

        <h3 className="text-3xl font-bold text-blue-700">
          {prediction}
        </h3>

        <p className="mt-2">
          Confidence: {confidence.toFixed(2)}%
        </p>
      </div>
    </div>
  );
}