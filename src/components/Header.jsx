import React from "react";
import { NavLink } from "react-router-dom";

const styles = {
  header: {
    padding: "20px",
    background: "#1e293b",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },

  title: {
    color: "white",
    marginRight: "auto",
  },

  navLink: {
    textDecoration: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    fontWeight: "bold",
    transition: "1s",
  },

  activeLink: {
    backgroundColor: "#3b82f6",
    color: "white",
    boxShadow: "0 4px 10px rgba(59,130,246,0.4)",
  },

  inactiveLink: {
    backgroundColor: "#e2e8f0",
    color: "#54310a",
  },
};

export default function Header() {
  const getLinkStyle = ({ isActive }) => ({
    ...styles.navLink,
    ...(isActive ? styles.activeLink : styles.inactiveLink),
  });

  return (
    <header style={styles.header}>
      <h2 style={styles.title}>React Router App</h2>

      <NavLink style={getLinkStyle} to="/">
        Home
      </NavLink>

      <NavLink style={getLinkStyle} to="/authors">
        Authors
      </NavLink>

      <NavLink style={getLinkStyle} to="/books">
        Books
      </NavLink>
    </header>
  );
}
