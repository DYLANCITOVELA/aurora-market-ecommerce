"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="product-card stagger-item group flex flex-col overflow-hidden rounded-2xl bg-white">
      <Link href={`/products/${product._id}`} className="relative block aspect-square overflow-hidden bg-sand-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover"
        />
        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-clay-500 px-3 py-1 font-body text-xs uppercase tracking-wide text-sand-50">
            Destacado
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="font-body text-xs uppercase tracking-wide text-clay-500">{product.category}</p>
        <Link href={`/products/${product._id}`}>
          <h3 className="font-display text-lg text-ink transition-colors group-hover:text-teal-700">
            {product.name}
          </h3>
        </Link>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-display text-lg text-teal-700">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addItem(product)}
            disabled={product.stock === 0}
            className="rounded-full border border-teal-700 px-4 py-2 font-body text-xs uppercase tracking-wide text-teal-700 transition-all hover:bg-teal-700 hover:text-sand-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {product.stock === 0 ? "Agotado" : "Agregar"}
          </button>
        </div>
      </div>
    </div>
  );
}
