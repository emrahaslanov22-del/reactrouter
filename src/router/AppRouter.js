import React from "react";
import { Route, Routes } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import Home from "../pages/Home";
import Author from "../pages/Authors/Author";
import Detalies from "../pages/Authors/Detalies";
import Book from "../pages/Books/Book";
import Node from "../pages/Books/Node";
import Reacte from "../pages/Books/Reacte";
import NotFound from "../pages/NotFound";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="authors" element={<Author />}>
          <Route path=":id" element={<Detalies />} />
        </Route>

        <Route path="books" element={<Book />}>
          <Route path="node" element={<Node />} />
          <Route path="react" element={<Reacte />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
