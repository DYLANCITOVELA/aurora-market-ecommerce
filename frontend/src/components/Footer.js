export default function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-sand-100">
      <div className="mx-auto max-w-6xl px-6 py-10 font-body text-sm text-ink/70">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-display text-lg text-ink">
            Aurora<span className="text-clay-500">.</span>Market
          </p>
          <p>Diseño y artesanía cotidiana, hechos para durar.</p>
          <p className="text-xs uppercase tracking-wide">© {new Date().getFullYear()} Aurora Market</p>
        </div>
      </div>
    </footer>
  );
}
