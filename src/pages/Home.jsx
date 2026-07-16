import React from "react";
import { Link, Outlet } from "react-router-dom";

const styles = {
  section: {
    maxWidth: "900px",
    margin: "50px auto",
    padding: "40px",
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
    textAlign: "center",
  },

  title: {
    fontSize: "2.3rem",
    color: "#1e3a8a",
    marginBottom: "20px",
  },

  description: {
    fontSize: "1.1rem",
    color: "#555",
    lineHeight: "1.8",
    marginBottom: "35px",
  },

  linkContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "35px",
  },

  link: {
    textDecoration: "none",
    background: "#2563eb",
    color: "#fff",
    padding: "12px 26px",
    borderRadius: "10px",
    fontWeight: "600",
    transition: "0.3s",
    boxShadow: "0 5px 15px rgba(37,99,235,.3)",
  },

  outlet: {
    marginTop: "30px",
    padding: "20px",
    borderRadius: "12px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
  },
};

export default function Home() {
  return (
    <section style={styles.section}>
      <h3 style={styles.title}>React Router Practice</h3>

      <section>
        <p style={styles.description}>
          A React Router practice application demonstrating navigation, nested
          routing, dynamic routes, layouts, URL parameters, and query parameters
          in a clean project structure.
        </p>
      </section>

      <section style={styles.linkContainer}>
        <Link
          to="books"
          style={styles.link}
          onMouseOver={(e) => (e.target.style.background = "#119c36")}
          onMouseOut={(e) => (e.target.style.background = "#2563eb")}
        >
        Go to Books
        </Link>

        <Link
          to="authors"
          style={styles.link}
          onMouseOver={(e) => (e.target.style.background = "#119c36")}
          onMouseOut={(e) => (e.target.style.background = "#2563eb")}
        >
          Go to Authors
        </Link>
      </section>

      <div style={styles.outlet}>
        <Outlet />
      </div>
    </section>
  );
}
