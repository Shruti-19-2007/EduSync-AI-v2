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
    <div style={styles.container}>
      <h2>Notifications</h2>

      {notifications.map((notification) => (
        <div key={notification.id} style={styles.card}>
          <h3>{notification.title}</h3>

          <p>{notification.message}</p>

          <small>{notification.date}</small>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    marginTop: "30px",
  },

  card: {
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    borderLeft: "5px solid #1565c0",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};
