"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { api } from "@/lib/api";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addItem } = useCart();

  useEffect(() => {
    api
      .getProduct(id)
      .then(setProduct)
      .catch(() => setError("No se pudo cargar el producto."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="px-6 py-20 text-center font-body text-sm text-ink/60">Cargando...</p>;
  }

  if (error || !product) {
    return <p className="px-6 py-20 text-center font-body text-sm text-ink/60">{error || "Producto no encontrado."}</p>;
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-sand-100 animate-fadeUp">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>

        <div className="flex flex-col gap-4 animate-fadeUp" style={{ animationDelay: "0.1s" }}>
          <span className="font-body text-xs uppercase tracking-wide text-clay-500">{product.category}</span>
          <h1 className="font-display text-3xl text-ink md:text-4xl">{product.name}</h1>
          <p className="font-display text-2xl text-teal-700">${product.price.toFixed(2)}</p>
          <p className="font-body text-sm leading-relaxed text-ink/70">{product.description}</p>
          <p className="font-body text-xs uppercase tracking-wide text-ink/50">
            {product.stock > 0 ? `${product.stock} unidades disponibles` : "Sin stock"}
          </p>

          <div className="mt-2 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-sand-200 px-4 py-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-teal-700 transition-transform hover:scale-110"
              >
                −
              </button>
              <span className="font-body text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="text-teal-700 transition-transform hover:scale-110"
              >
                +
              </button>
            </div>

            <button
              onClick={() => addItem(product, quantity)}
              disabled={product.stock === 0}
              className="flex-1 rounded-full bg-teal-700 py-3 font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {product.stock === 0 ? "Agotado" : "Agregar al carrito"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
