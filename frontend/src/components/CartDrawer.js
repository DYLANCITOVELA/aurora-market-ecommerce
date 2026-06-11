"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    totalPrice,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-ink/40 animate-fadeIn"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-sand-50 shadow-2xl animate-slideInRight">
        <div className="flex items-center justify-between border-b border-sand-200 px-6 py-5">
          <h2 className="font-display text-xl text-ink">Tu carrito</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-2xl leading-none text-teal-700 transition-transform hover:scale-110"
            aria-label="Cerrar carrito"
          >
            ×
          </button>
        </div>

        <div className="thin-scroll flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center font-body text-sm text-ink/60">
              Tu carrito está vacío. Agrega productos para verlos aquí.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.product}
                  className="flex gap-4 border-b border-sand-200 pb-4 animate-fadeUp"
                >
                  <div className="relative h-20 w-20 overflow-hidden rounded-lg bg-sand-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="font-body text-sm font-semibold text-ink">{item.name}</p>
                      <p className="font-body text-sm text-clay-500">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.product, item.quantity - 1)}
                        className="h-7 w-7 rounded-full border border-teal-700 text-teal-700 transition-colors hover:bg-teal-700 hover:text-sand-50"
                      >
                        −
                      </button>
                      <span className="font-body text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product, item.quantity + 1)}
                        className="h-7 w-7 rounded-full border border-teal-700 text-teal-700 transition-colors hover:bg-teal-700 hover:text-sand-50"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.product)}
                        className="ml-auto font-body text-xs uppercase tracking-wide text-clay-500 link-underline"
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-sand-200 px-6 py-5">
          <div className="mb-4 flex items-center justify-between font-display text-lg text-ink">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={() => setIsCartOpen(false)}
            className={`block w-full rounded-full bg-teal-700 py-3 text-center font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-[1.02] active:scale-[0.98] ${
              items.length === 0 ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Ir a pagar
          </Link>
        </div>
      </aside>
    </div>
  );
}
