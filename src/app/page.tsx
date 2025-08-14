import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Catalog from '@/components/Catalog';

export default function Page(): JSX.Element {
  const whatsappPhone = '556193275183';
  const whatsappMessage = 'Olá, vim pelo seu site e desejo fazer um orçamento para móveis planejados.';

  return (
    <>
      <Header />

      <main>
        <section className="bg-gray-50">
          <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
                Marcenaria em Lunabel, Novo Gama - GO
              </h1>
              <p className="mt-4 text-gray-600">
                Móveis planejados sob medida: cozinhas, closets, lavanderias e banheiros. Atendimento em Lunabel e região.
              </p>
              <div className="mt-6">
                <a
                  href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md bg-gray-900 px-5 py-3 text-white hover:bg-black"
                >
                  Solicitar orçamento
                </a>
              </div>
            </div>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border bg-white shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop"
                alt="Marcenaria planejada"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Catálogo</h2>
            <p className="mt-2 text-gray-600">Alguns dos nossos projetos mais recentes.</p>
          </div>
          <div className="mt-6">
            <Catalog />
          </div>
        </section>

        <section id="depoimentos" className="py-12 md:py-16 bg-white">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Depoimentos</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <blockquote className="rounded-lg border p-6 text-gray-700 bg-gray-50">
                “Excelente execução e cuidado com os detalhes. Recomendo!” — Ana M.
              </blockquote>
              <blockquote className="rounded-lg border p-6 text-gray-700 bg-gray-50">
                “Entrega dentro do prazo e acabamento impecável.” — Pedro S.
              </blockquote>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton phoneE164={whatsappPhone} message={whatsappMessage} />
    </>
  );
}
