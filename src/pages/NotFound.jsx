import React from "react";
import { Link } from "react-router-dom";

const styles = {
  container: {
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
    background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
  },

  title: {
    fontSize: "7rem",
    margin: 0,
    color: "#2563eb",
    fontWeight: "bold",
    textShadow: "2px 2px 10px rgba(0,0,0,.15)",
  },

  subtitle: {
    fontSize: "2rem",
    margin: "10px 0",
    color: "#1e293b",
  },

  text: {
    fontSize: "1.1rem",
    color: "#64748b",
    maxWidth: "500px",
    lineHeight: "1.7",
    marginBottom: "30px",
  },

  button: {
    textDecoration: "none",
    background: "#2563eb",
    color: "#fff",
    padding: "14px 30px",
    borderRadius: "10px",
    fontWeight: "600",
    fontSize: "1rem",
    boxShadow: "0 8px 18px rgba(37,99,235,.35)",
    transition: "1s",
  },
};

export default function NotFound() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404</h1>

      <h2 style={styles.subtitle}>Page Not Found</h2>
      <Link
        to="/"
        style={styles.button}
        onMouseOver={(e) => (e.target.style.background = "#992309")}
        onMouseOut={(e) => (e.target.style.background = "#2563eb")}
      >
        Go to Home
      </Link>
    </div>
  );
}
