import React from "react";
import { useParams } from "react-router-dom";

export default function Detalies() {
  const { id } = useParams();

  return (
    <div>
      <h2>Author Details</h2>
      <p>Author ID: {id}</p>
    </div>
  );
}
