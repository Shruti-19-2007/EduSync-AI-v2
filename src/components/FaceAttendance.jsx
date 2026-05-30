import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

export default function FaceAttendance() {
  const videoRef = useRef();
  const [status, setStatus] = useState("Loading model...");

  useEffect(() => {
    loadModel();
  }, []);

  const loadModel = async () => {
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");

      setStatus("Model Loaded ✅");

      startVideo();
    } catch (err) {
      console.error(err);
      setStatus("Model Loading Failed ❌");
    }
  };

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      videoRef.current.srcObject = stream;

      detectFaces();
    } catch (err) {
      console.error(err);
      setStatus("Camera Access Denied ❌");
    }
  };

  const detectFaces = () => {
    setInterval(async () => {
      if (!videoRef.current) return;

      const detections = await faceapi.detectAllFaces(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      );

      if (detections.length > 0) {
        setStatus("Face Detected ✅");
      } else {
        setStatus("No Face Found ❌");
      }
    }, 1000);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>{status}</h2>

      <video
        ref={videoRef}
        autoPlay
        muted
        width="500"
        height="350"
        style={{
          border: "2px solid #1565c0",
          borderRadius: "10px",
        }}
      />
    </div>
  );
}
