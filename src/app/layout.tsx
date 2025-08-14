import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Marcenaria em Lunabel | Móveis Planejados em Novo Gama - GO',
  description:
    'Marcenaria em Lunabel (Novo Gama - GO). Móveis planejados sob medida: cozinhas, closets, lavanderias e banheiros. Orçamentos rápidos pelo WhatsApp.',
  keywords: [
    'marcenaria Lunabel',
    'móveis planejados Novo Gama',
    'marcenaria Novo Gama',
    'closet planejado',
    'cozinha planejada',
    'lavanderia planejada',
    'banheiro planejado'
  ],
  openGraph: {
    title: 'Marcenaria em Lunabel | Móveis Planejados em Novo Gama - GO',
    description:
      'Projetos sob medida em Lunabel (Novo Gama). Solicite seu orçamento via WhatsApp.',
    locale: 'pt_BR',
    type: 'website'
  },
  metadataBase: new URL('https://example.com')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh flex flex-col">
        {/* Local SEO structured data */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Marcenaria - Móveis Planejados',
              address: {
                '@type': 'PostalAddress',
                streetAddress:
                  'Lunabel, 3A - R. Alessandra, 312 - Jardim Paiva',
                addressLocality: 'Novo Gama',
                addressRegion: 'GO',
                addressCountry: 'BR',
              },
              url: 'https://example.com',
              telephone: '+55 61 9327-5183',
              areaServed: 'Lunabel, Novo Gama - GO',
              sameAs: [
                `https://wa.me/556193275183`,
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
