"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

const emptyForm = { name: "", description: "", price: "", image: "", category: "", stock: "", featured: false };

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== "admin") {
      router.push("/");
      return;
    }
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading]);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [p, o] = await Promise.all([api.getProducts(), api.getOrders()]);
      setProducts(p);
      setOrders(o);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };
    try {
      if (editingId) {
        await api.updateProduct(editingId, payload);
      } else {
        await api.createProduct(payload);
      }
      resetForm();
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      stock: product.stock,
      featured: product.featured,
    });
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este producto?")) return;
    await api.deleteProduct(id);
    loadAll();
  };

  const handleStatusChange = async (id, status) => {
    await api.updateOrderStatus(id, status);
    loadAll();
  };

  if (authLoading || loading) {
    return <p className="px-6 py-20 text-center font-body text-sm text-ink/60">Cargando...</p>;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-8 font-display text-3xl text-ink animate-fadeUp">Panel de administración</h1>

      <div className="mb-8 flex gap-2">
        {["products", "orders"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 font-body text-sm uppercase tracking-wide transition-colors ${
              tab === t ? "bg-teal-700 text-sand-50" : "bg-sand-200 text-teal-700"
            }`}
          >
            {t === "products" ? "Productos" : "Pedidos"}
          </button>
        ))}
      </div>

      {error && <p className="mb-4 font-body text-sm text-clay-600">{error}</p>}

      {tab === "products" && (
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 animate-fadeUp">
            <h2 className="font-display text-xl text-ink">
              {editingId ? "Editar producto" : "Nuevo producto"}
            </h2>
            <input
              type="text" required placeholder="Nombre"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-full border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none focus:border-teal-700"
            />
            <textarea
              required placeholder="Descripción" rows={3}
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="rounded-2xl border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none focus:border-teal-700"
            />
            <input
              type="number" step="0.01" required placeholder="Precio"
              value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="rounded-full border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none focus:border-teal-700"
            />
            <input
              type="text" required placeholder="URL de imagen"
              value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="rounded-full border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none focus:border-teal-700"
            />
            <input
              type="text" required placeholder="Categoría"
              value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-full border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none focus:border-teal-700"
            />
            <input
              type="number" required placeholder="Stock"
              value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="rounded-full border border-sand-200 bg-white px-5 py-2.5 font-body text-sm outline-none focus:border-teal-700"
            />
            <label className="flex items-center gap-2 font-body text-sm text-ink/70">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Producto destacado
            </label>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded-full bg-teal-700 py-2.5 font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-[1.02] active:scale-95"
              >
                {editingId ? "Guardar cambios" : "Crear producto"}
              </button>
              {editingId && (
                <button
                  type="button" onClick={resetForm}
                  className="rounded-full border border-teal-700 px-5 py-2.5 font-body text-sm uppercase tracking-wide text-teal-700"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="animate-fadeUp" style={{ animationDelay: "0.1s" }}>
            <h2 className="mb-3 font-display text-xl text-ink">Productos ({products.length})</h2>
            <ul className="flex flex-col gap-3">
              {products.map((p) => (
                <li key={p._id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-3">
                  <div>
                    <p className="font-body text-sm font-semibold text-ink">{p.name}</p>
                    <p className="font-body text-xs text-ink/50">${p.price.toFixed(2)} · stock: {p.stock}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(p)} className="font-body text-xs uppercase tracking-wide text-teal-700 link-underline">
                      Editar
                    </button>
                    <button onClick={() => handleDelete(p._id)} className="font-body text-xs uppercase tracking-wide text-clay-500 link-underline">
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="animate-fadeUp">
          <h2 className="mb-3 font-display text-xl text-ink">Pedidos ({orders.length})</h2>
          <ul className="flex flex-col gap-3">
            {orders.map((order) => (
              <li key={order._id} className="rounded-xl bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-body text-sm font-semibold text-ink">
                      #{order._id.slice(-6)} · {order.user?.name}
                    </p>
                    <p className="font-body text-xs text-ink/50">{order.user?.email}</p>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="rounded-full border border-sand-200 bg-white px-4 py-1.5 font-body text-xs uppercase tracking-wide outline-none focus:border-teal-700"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <p className="mt-2 font-display text-lg text-teal-700">${order.totalPrice.toFixed(2)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
