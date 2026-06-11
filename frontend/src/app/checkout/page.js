"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [form, setForm] = useState({ address: "", city: "", postalCode: "", country: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await api.createOrder({
        items: items.map(({ product, quantity }) => ({ product, quantity })),
        shippingAddress: form,
        paymentMethod: "card",
      });
      clearCart();
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center animate-fadeUp">
        <h1 className="font-display text-3xl text-ink">¡Pedido realizado!</h1>
        <p className="mt-3 font-body text-sm text-ink/60">
          Gracias por tu compra. Puedes revisar el estado en tus pedidos.
        </p>
        <a href="/orders" className="mt-6 inline-block rounded-full bg-teal-700 px-8 py-3 font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-105">
          Ver mis pedidos
        </a>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className="px-6 py-20 text-center font-body text-sm text-ink/60">
        Tu carrito está vacío.
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 font-display text-3xl text-ink animate-fadeUp">Finalizar compra</h1>

      <div className="grid gap-10 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fadeUp" style={{ animationDelay: "0.1s" }}>
          <input
            type="text" required placeholder="Dirección"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="rounded-full border border-sand-200 bg-white px-5 py-3 font-body text-sm outline-none focus:border-teal-700"
          />
          <input
            type="text" required placeholder="Ciudad"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="rounded-full border border-sand-200 bg-white px-5 py-3 font-body text-sm outline-none focus:border-teal-700"
          />
          <input
            type="text" required placeholder="Código postal"
            value={form.postalCode}
            onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
            className="rounded-full border border-sand-200 bg-white px-5 py-3 font-body text-sm outline-none focus:border-teal-700"
          />
          <input
            type="text" required placeholder="País"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            className="rounded-full border border-sand-200 bg-white px-5 py-3 font-body text-sm outline-none focus:border-teal-700"
          />

          {!user && (
            <p className="font-body text-sm text-clay-600">
              Debes iniciar sesión para completar la compra.
            </p>
          )}
          {error && <p className="font-body text-sm text-clay-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-teal-700 py-3 font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
          >
            {loading ? "Procesando..." : "Confirmar pedido"}
          </button>
        </form>

        <div className="animate-fadeUp" style={{ animationDelay: "0.2s" }}>
          <h2 className="mb-4 font-display text-xl text-ink">Resumen</h2>
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <li key={item.product} className="flex justify-between font-body text-sm text-ink/80">
                <span>{item.name} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-sand-200 pt-4 font-display text-lg text-ink">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
