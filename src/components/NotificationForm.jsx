import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function NotificationForm() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const addNotification = async () => {
    if (!title || !message) return;

    await addDoc(collection(db, "notifications"), {
      title,
      message,
      date: new Date().toLocaleDateString(),
    });

    setTitle("");
    setMessage("");

    alert("Notification Added");
  };

  return (
    <div>
      <h2>Teacher Notifications</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Notification Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addNotification}>Send Notification</button>
    </div>
  );
}
