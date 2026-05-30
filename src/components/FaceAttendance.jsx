import { useEffect, useRef } from "react";

export default function FaceAttendance() {
  const videoRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Camera error:", err);
      });
  }, []);

  return (
    <div>
      <h2>Face Attendance System</h2>

      <video ref={videoRef} autoPlay muted width="500" height="350" />
    </div>
  );
}
