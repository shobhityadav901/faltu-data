import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  // saare users load karo
  const loadUsers = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    const userList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setUsers(userList);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="box">
      <h2>Admin Panel</h2>

      <button onClick={() => navigate("/dashboard")}>
        Go to Dashboard
      </button>

      <h3>All Registered Users</h3>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.email} — <b>{u.role}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
