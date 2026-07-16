import React from "react";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

const style = {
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
};

export default function Author() {
  return (
    <div>
      <h2>Authors</h2>
      <div>
        <Link style={style.link} to="1">
          Author 1
        </Link>
      </div>
      <div style={{marginTop:"50px"}}>
        <Link style={style.link} to="2">
          Author 2
        </Link>
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
