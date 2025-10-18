"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export default function AdministracionPage() {
  const [productos, setProductos] = useState([]);
  const router = useRouter();

  // Cargar productos desde backend
  useEffect(() => {
    fetch("http://localhost:4000/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (confirm("¿Seguro que deseas eliminar este producto?")) {
      await fetch(`http://localhost:4000/api/productos/${id}`, { method: "DELETE" });
      setProductos(productos.filter((prod) => prod.id !== id));
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-rose-700">Administración de Productos</h1>
        <button
          onClick={() => router.push("/menu/administracion/nuevo")}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-lg transition transform hover:scale-105"
        >
          <FaPlus /> Nuevo Producto
        </button>
      </div>

      <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <thead className="bg-amber-200 text-rose-800">
          <tr>
            <th className="py-3 px-4 text-left">Nombre</th>
            <th className="py-3 px-4 text-left">Precio</th>
            <th className="py-3 px-4 text-left">Stock</th>
            <th className="py-3 px-4 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((prod) => (
            <tr key={prod.id} className="border-b hover:bg-amber-50">
              <td className="py-3 px-4">{prod.nombre}</td>
              <td className="py-3 px-4">S/ {prod.precio}</td>
              <td className="py-3 px-4">{prod.stock}</td>
              <td className="py-3 px-4 flex justify-center gap-3">
                <button
                  onClick={() => router.push(`/menu/administracion/${prod.id}/editar`)}
                  className="text-blue-500 hover:text-blue-700"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => handleDelete(prod.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
