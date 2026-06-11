"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-6 py-20">
      <h1 className="mb-2 font-display text-3xl text-ink animate-fadeUp">Crear cuenta</h1>
      <p className="mb-8 font-body text-sm text-ink/60 animate-fadeUp">
        Regístrate para guardar tus pedidos y direcciones.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fadeUp" style={{ animationDelay: "0.1s" }}>
        <input
          type="text"
          required
          placeholder="Nombre completo"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-full border border-sand-200 bg-white px-5 py-3 font-body text-sm outline-none transition-colors focus:border-teal-700"
        />
        <input
          type="email"
          required
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-full border border-sand-200 bg-white px-5 py-3 font-body text-sm outline-none transition-colors focus:border-teal-700"
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Contraseña (mín. 6 caracteres)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="rounded-full border border-sand-200 bg-white px-5 py-3 font-body text-sm outline-none transition-colors focus:border-teal-700"
        />

        {error && <p className="font-body text-sm text-clay-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-teal-700 py-3 font-body text-sm uppercase tracking-wide text-sand-50 transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
        >
          {loading ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>

      <p className="mt-6 font-body text-sm text-ink/60">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="link-underline text-teal-700">
          Ingresa
        </Link>
      </p>
    </div>
  );
}
