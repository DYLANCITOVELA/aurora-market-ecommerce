"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (keyword) params.set("keyword", keyword);
      if (category) params.set("category", category);
      const query = params.toString() ? `?${params.toString()}` : "";
      const data = await api.getProducts(query);
      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const categories = ["Electrónica", "Accesorios", "Calzado", "Hogar", "Ropa"];

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-2 font-display text-4xl text-ink animate-fadeUp">Catálogo</h1>
      <p className="mb-8 font-body text-sm text-ink/60 animate-fadeUp">
        Explora nuestra colección completa de productos.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          load();
        }}
        className="mb-10 flex flex-col gap-3 md:flex-row md:items-center"
      >
        <input
          type="text"
          placeholder="Buscar productos..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="flex-1 rounded-full border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none transition-colors focus:border-teal-700"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none transition-colors focus:border-teal-700"
        >
          <option value="">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded-full bg-teal-700 px-6 py-2.5 font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-105 active:scale-95"
        >
          Buscar
        </button>
      </form>

      {loading ? (
        <p className="font-body text-sm text-ink/60">Cargando productos...</p>
      ) : products.length === 0 ? (
        <p className="font-body text-sm text-ink/60">
          No se encontraron productos. Ejecuta el seed del backend para cargar datos de ejemplo.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
