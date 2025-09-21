// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App





import { Outlet, useLocation, useMatches } from "react-router-dom";
import { useEffect, useRef } from "react";
import SkipLink from "./components/SkipLink";
import Nav from "./components/Nav";

export default function App(){
  const location = useLocation();
  const matches = useMatches(); // para leer titles desde cada ruta
  const mainRef = useRef(null);

  useEffect(() => {
    // 1) Título del documento a partir de handle.title
    const last = matches[matches.length - 1];
    const title = last?.handle?.title ? `SPA Accesible · ${last.handle.title}` : "SPA Accesible";
    document.title = title;

    // 2) Enfoque del contenido principal al cambiar de ruta
    mainRef.current?.focus();
  }, [location, matches]);

  return (
    <>
      <SkipLink />
      <header className="container" role="banner">
        <h1 style={{marginBottom:".25rem"}}>SPA Accesible</h1>
        <p style={{color:"var(--muted)",marginTop:0}}>Demostración de WCAG 2.1 AA</p>
        <Nav />
      </header>

      <main
        id="contenido"
        ref={mainRef}
        tabIndex="-1"
        className="container"
        role="main"
        aria-live="polite"
      >
        <Outlet />
      </main>

      <footer className="container">
        <small>© 2025 — Accesibilidad primero</small>
      </footer>
    </>
  );
}
