import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("login");
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");

  // LOGIN PAGE
  if (page === "login") {
    return (
      <div style={styles.container}>
        <h2>Student Help</h2>
        <input placeholder="Email" style={styles.input} />
        <input placeholder="Password" type="password" style={styles.input} />
        <button style={styles.button} onClick={() => setPage("dashboard")}>
          Login
        </button>
        <p onClick={() => setPage("signup")} style={styles.link}>
          Create Account
        </p>
      </div>
    );
  }

  // SIGNUP PAGE
  if (page === "signup") {
    return (
      <div style={styles.container}>
        <h2>Signup</h2>
        <input placeholder="Email" style={styles.input} />
        <input placeholder="Password" type="password" style={styles.input} />
        <button style={styles.button} onClick={() => setPage("login")}>
          Signup
        </button>
      </div>
    );
  }

  // DASHBOARD
  if (page === "dashboard") {
    return (
      <div style={styles.container}>
        <h2>Student Dashboard</h2>

        <input
          placeholder="Write a note"
          style={styles.input}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button
          style={styles.button}
          onClick={() => {
            setNotes([...notes, note]);
            setNote("");
          }}
        >
          Add Note
        </button>

        <ul>
          {notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>

        <button style={styles.outline} onClick={() => setPage("forum")}>
          Go to Forum
        </button>

        <button style={styles.outline} onClick={() => setPage("login")}>
          Logout
        </button>
      </div>
    );
  }

  // FORUM
  if (page === "forum") {
    return (
      <div style={styles.container}>
        <h2>Discussion Forum</h2>
        <p>Students can ask doubts here</p>
        <button style={styles.button} onClick={() => setPage("dashboard")}>
          Back
        </button>
      </div>
    );
  }
}

const styles = {
  container: {
    width: "300px",
    margin: "80px auto",
    padding: "20px",
    background: "#fff",
    borderRadius: "8px",
    textAlign: "center",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "8px",
    margin: "5px 0",
  },
  button: {
    width: "100%",
    padding: "8px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    marginTop: "8px",
  },
  outline: {
    width: "100%",
    padding: "8px",
    marginTop: "8px",
  },
  link: {
    color: "blue",
    cursor: "pointer",
    marginTop: "10px",
  },
};
