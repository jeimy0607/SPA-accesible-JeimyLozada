// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./styles.css";

const router = createBrowserRouter([
  { path: "/", element: <App />, children: [
    { index: true, element: <Home />,     handle:{ title:"Inicio" } },
    { path: "productos", element: <Products />, handle:{ title:"Productos" } },
    { path: "contacto",  element: <Contact />,  handle:{ title:"Contacto" } },
    { path: "*",         element: <NotFound />, handle:{ title:"404" } },
  ] }
]);

// (Opcional) auditoría automática con axe en desarrollo
if (import.meta.env.DEV) {
  import("@axe-core/react").then(({ default: axe }) => {
    import("react-dom").then(ReactDOMModule => {
      axe(React, ReactDOMModule, 1000);
    });
  }).catch(() => {});
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
