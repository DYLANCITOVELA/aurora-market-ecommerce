"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

const statusLabels = {
  pending: "Pendiente",
  processing: "Procesando",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
};

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    api.getMyOrders().then(setOrders).finally(() => setLoading(false));
  }, [user, authLoading, router]);

  if (authLoading || loading) {
    return <p className="px-6 py-20 text-center font-body text-sm text-ink/60">Cargando...</p>;
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 font-display text-3xl text-ink animate-fadeUp">Mis pedidos</h1>

      {orders.length === 0 ? (
        <p className="font-body text-sm text-ink/60">Aún no tienes pedidos.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {orders.map((order, i) => (
            <li
              key={order._id}
              className="stagger-item rounded-2xl bg-white p-5 shadow-sm"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-body text-xs uppercase tracking-wide text-ink/50">
                  Pedido #{order._id.slice(-6)}
                </span>
                <span className="rounded-full bg-sand-200 px-3 py-1 font-body text-xs uppercase tracking-wide text-teal-700">
                  {statusLabels[order.status] || order.status}
                </span>
              </div>
              <ul className="mt-3 flex flex-col gap-1">
                {order.items.map((item) => (
                  <li key={item.product} className="font-body text-sm text-ink/80">
                    {item.name} × {item.quantity}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between font-display text-lg text-ink">
                <span>Total</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
