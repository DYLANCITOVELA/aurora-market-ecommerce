"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { api } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getProducts("?featured=true")
      .then(setFeatured)
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-teal-700 px-6 py-24 text-sand-50 md:py-32">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 animate-fadeUp">
          <span className="font-body text-xs uppercase tracking-[0.3em] text-clay-400">
            Nueva colección
          </span>
          <h1 className="max-w-2xl font-display text-4xl leading-tight md:text-6xl">
            Objetos cotidianos, hechos para acompañarte mucho tiempo.
          </h1>
          <p className="max-w-md font-body text-base text-sand-100/90">
            Curamos productos de diseño simple y materiales honestos para tu casa, tu ropa y tu día a día.
          </p>
          <Link
            href="/products"
            className="mt-2 rounded-full bg-clay-500 px-8 py-3 font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-105 active:scale-95"
          >
            Explorar tienda
          </Link>
        </div>

        {/* Decorative shapes */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-clay-500/20 animate-fadeIn" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-sand-200/10 animate-fadeIn" />
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-3xl text-ink">Destacados</h2>
          <Link href="/products" className="link-underline font-body text-sm uppercase tracking-wide text-teal-700">
            Ver todo
          </Link>
        </div>

        {loading ? (
          <p className="font-body text-sm text-ink/60">Cargando productos...</p>
        ) : featured.length === 0 ? (
          <p className="font-body text-sm text-ink/60">
            No hay productos destacados aún. Ejecuta el seed del backend para cargar datos de ejemplo.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Banner */}
      <section className="bg-sand-200 px-6 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <div className="relative h-48 w-full max-w-sm overflow-hidden rounded-2xl md:h-56 animate-fadeUp">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
              alt="Espacio de trabajo minimalista"
              fill
              className="object-cover"
            />
          </div>
          <div className="animate-fadeUp">
            <h3 className="font-display text-2xl text-ink md:text-3xl">
              Diseño simple, calidad duradera
            </h3>
            <p className="mt-3 max-w-md font-body text-sm text-ink/70">
              Trabajamos con talleres pequeños que priorizan materiales naturales y procesos responsables.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
