import React from "react";
import { Link, Outlet, useSearchParams } from "react-router-dom";

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "35px",
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 12px 30px rgba(0,0,0,.12)",
    textAlign: "center",
  },

  title: {
    fontSize: "2rem",
    color: "#1e3a8a",
    marginBottom: "25px",
  },

  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "30px",
  },

  link: {
    textDecoration: "none",
    color: "#fff",
    background: "#2563eb",
    padding: "12px 22px",
    borderRadius: "10px",
    fontWeight: "600",
    transition: ".3s",
    boxShadow: "0 6px 15px rgba(37,99,235,.35)",
  },

  filterBox: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
    marginTop: "20px",
  },

  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    margin: "20px 0",
    flexWrap: "wrap",
  },

  button: {
    padding: "12px 22px",
    border: "none",
    borderRadius: "10px",
    background: "#0f766e",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: ".3s",
    boxShadow: "0 5px 15px rgba(15,118,110,.3)",
  },

  info: {
    fontSize: "18px",
    color: "#334155",
    marginTop: "15px",
  },

  category: {
    color: "#2563eb",
    fontWeight: "bold",
  },

  outlet: {
    marginTop: "35px",
    padding: "20px",
    borderRadius: "12px",
    background: "#eef6ff",
    border: "1px dashed #3b82f6",
  },
};

export default function Book() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "Not selected";

  const showFrontend = () => {
    setSearchParams({
      category: "frontend",
    });
  };

  const showBackend = () => {
    setSearchParams({
      category: "backend",
    });
  };

  const clearCategory = () => {
    setSearchParams({});
  };

  return (
    <section style={styles.container}>
      <h2 style={styles.title}>Books Library</h2>

      <div style={styles.links}>
        <Link
          to="react"
          style={styles.link}
          onMouseOver={(e) => (e.target.style.background = "#087634")}
          onMouseOut={(e) => (e.target.style.background = "#2563eb")}
        >
          React Book
        </Link>

        <Link
          to="node"
          style={styles.link}
          onMouseOver={(e) => (e.target.style.background = "#087634")}
          onMouseOut={(e) => (e.target.style.background = "#2563eb")}
        >
          Node Book
        </Link>
      </div>

      <div style={styles.filterBox}>
        <h3>Choose Category</h3>

        <div style={styles.buttonGroup}>
          <button
            style={styles.button}
            onClick={showFrontend}
            onMouseOver={(e) => (e.target.style.background = "#087634")}
            onMouseOut={(e) => (e.target.style.background = "#0f766e")}
          >
            Frontend
          </button>

          <button
            style={styles.button}
            onClick={showBackend}
            onMouseOver={(e) => (e.target.style.background = "#087634")}
            onMouseOut={(e) => (e.target.style.background = "#0f766e")}
          >
            Backend
          </button>

          <button
            style={styles.button}
            onClick={clearCategory}
            onMouseOver={(e) => (e.target.style.background = "#115e59")}
            onMouseOut={(e) => (e.target.style.background = "#0f766e")}
          >
            Clear
          </button>
        </div>

        <p style={styles.info}>
          Selected Category: <span style={styles.category}>{category}</span>
        </p>
      </div>

      <div style={styles.outlet}>
        <Outlet />
      </div>
    </section>
  );
}
