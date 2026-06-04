import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function NotificationsList() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      const snapshot = await getDocs(collection(db, "notifications"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setNotifications(data);
    };

    fetchNotifications();
  }, []);

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>School Notifications</h2>

      {notifications.map((item) => (
        <div
          key={item.id}
          style={{
            backgroundColor: "#f5f5f5",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{item.title}</h3>
          <p>{item.message}</p>
          <small>{item.date}</small>
        </div>
      ))}
    </div>
  );
}
