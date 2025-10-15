const BASE_URL = "http://localhost:4000/api";

export const login = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error en login");
  return data;
};

export const getProductos = async (token) => {
  const res = await fetch(`${BASE_URL}/productos`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al obtener productos");
  return data;
};

export const getVentas = async (token) => {
  const res = await fetch(`${BASE_URL}/ventas`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al obtener ventas");
  return data;
};
