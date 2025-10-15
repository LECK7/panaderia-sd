"use client";

import { useEffect, useState } from "react";
import { getProductos, getVentas } from "../services/api";
import { useAuth } from "../context/AuthContext";
import LoginForm from "../components/LoginForm";

export default function Home() {
  const { token, usuario } = useAuth(); // ✅ ya funciona
  const [productos, setProductos] = useState([]);
  const [ventas, setVentas] = useState([]);

  useEffect(() => {
    if (token) {
      getProductos(token).then(setProductos).catch(console.error);
      getVentas(token).then(setVentas).catch(console.error);
    }
  }, [token]);

  if (!token) return <LoginForm />;

  return (
    <div className="p-4">
      <h1>Bienvenido, {usuario.nombre}</h1>

      <h2>Productos:</h2>
      <ul>
        {productos.map((p) => (
          <li key={p.id}>{p.nombre} - {p.precio}€ - Stock: {p.stock}</li>
        ))}
      </ul>

      <h2>Ventas:</h2>
      <ul>
        {ventas.map((v) => (
          <li key={v.id}>Código: {v.codigo} - Total: {v.total}</li>
        ))}
      </ul>
    </div>
  );
}
