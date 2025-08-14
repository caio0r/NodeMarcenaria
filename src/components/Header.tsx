export default function Header(): JSX.Element {
  return (
    <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="font-semibold text-xl tracking-tight">
          MDF Planejado
        </a>
        <nav className="hidden md:flex gap-6 text-sm text-gray-700">
          <a href="#catalogo" className="hover:text-gray-900">Catálogo</a>
          <a href="#depoimentos" className="hover:text-gray-900">Depoimentos</a>
          <a href="#contato" className="hover:text-gray-900">Contato</a>
        </nav>
      </div>
    </header>
  );
}
