import { NavLink } from "react-router-dom";

export default function Nav(){
  return (
    <nav aria-label="Navegación principal">
      <ul>
        <li><NavLink to="/" end>Inicio</NavLink></li>
        <li><NavLink to="/productos">Productos</NavLink></li>
        <li><NavLink to="/contacto">Contacto</NavLink></li>
      </ul>
    </nav>
  );
}
