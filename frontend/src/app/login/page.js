"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-6 py-20">
      <h1 className="mb-2 font-display text-3xl text-ink animate-fadeUp">Ingresar</h1>
      <p className="mb-8 font-body text-sm text-ink/60 animate-fadeUp">
        Usa <strong>admin@demo.com / admin123</strong> o <strong>user@demo.com / user123</strong> si ejecutaste el seed.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fadeUp" style={{ animationDelay: "0.1s" }}>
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
          placeholder="Contraseña"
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
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>

      <p className="mt-6 font-body text-sm text-ink/60">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="link-underline text-teal-700">
          Regístrate
        </Link>
      </p>
    </div>
  );
}
