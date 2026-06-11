"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-sand-50/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl tracking-tight text-ink">
          Aurora<span className="text-clay-500">.</span>Market
        </Link>

        <nav className="hidden items-center gap-8 font-body text-sm uppercase tracking-wide text-teal-700 md:flex">
          <Link href="/" className="link-underline">Inicio</Link>
          <Link href="/products" className="link-underline">Productos</Link>
          {user ? (
            <>
              <Link href="/orders" className="link-underline">Mis pedidos</Link>
              {user.role === "admin" && (
                <Link href="/admin" className="link-underline">Admin</Link>
              )}
              <button onClick={logout} className="link-underline">
                Salir ({user.name.split(" ")[0]})
              </button>
            </>
          ) : (
            <Link href="/login" className="link-underline">Ingresar</Link>
          )}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative rounded-full border border-teal-700 px-4 py-2 text-sm font-body uppercase tracking-wide text-teal-700 transition-colors hover:bg-teal-700 hover:text-sand-50"
          >
            Carrito
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 animate-scaleIn items-center justify-center rounded-full bg-clay-500 text-xs text-sand-50">
                {totalItems}
              </span>
            )}
          </button>

          <button
            className="md:hidden text-ink"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Abrir menú"
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-3 border-t border-sand-200 px-6 py-4 font-body text-sm uppercase tracking-wide text-teal-700 md:hidden animate-fadeIn">
          <Link href="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
          <Link href="/products" onClick={() => setMenuOpen(false)}>Productos</Link>
          {user ? (
            <>
              <Link href="/orders" onClick={() => setMenuOpen(false)}>Mis pedidos</Link>
              {user.role === "admin" && (
                <Link href="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
              )}
              <button onClick={() => { logout(); setMenuOpen(false); }} className="text-left">
                Salir
              </button>
            </>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)}>Ingresar</Link>
          )}
        </nav>
      )}
    </header>
  );
}
