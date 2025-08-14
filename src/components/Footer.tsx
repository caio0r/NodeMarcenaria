export default function Footer(): JSX.Element {
  return (
    <footer id="contato" className="mt-16 border-t bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="font-semibold mb-2">Marcenaria</h3>
          <p className="text-sm text-gray-600">Móveis planejados sob medida.</p>
        </div>
        <div>
          <h4 className="font-medium mb-2">Contato</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>WhatsApp: (61) 9327-5183</li>
            <li>E-mail: contato@exemplo.com</li>
            <li>Endereço: Lunabel, 3A - R. Alessandra, 312 - Jardim Paiva, Novo Gama - GO</li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-2">Horário</h4>
          <p className="text-sm text-gray-600">Seg a Sex, 8h às 18h</p>
        </div>
      </div>
      <div className="text-center text-xs text-gray-500 py-4">© {new Date().getFullYear()} Marcenaria. Todos os direitos reservados.</div>
    </footer>
  );
}
