type WhatsAppButtonProps = {
  phoneE164: string; // Ex.: 5599999999999
  message?: string;
};

export default function WhatsAppButton({ phoneE164, message }: WhatsAppButtonProps): JSX.Element {
  const text = encodeURIComponent(message ?? 'Olá! Gostaria de solicitar um orçamento.');
  const href = `https://wa.me/${phoneE164}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 font-medium text-white shadow-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400"
      aria-label="Fale no WhatsApp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="h-5 w-5 fill-current" aria-hidden>
        <path d="M380.9 97.1C339 55.1 283.2 32 224.9 32 106.1 32 10.7 127.4 10.7 246.2c0 37.8 9.9 74.8 28.6 107.4L0 480l129.3-38.1c31.6 17.3 67.2 26.4 103.5 26.4h.1c118.8 0 214.2-95.4 214.2-214.3 0-57.3-22.3-111.2-66.2-156.9zM224.9 438.4c-31.3 0-61.9-8.4-88.5-24.3l-6.3-3.7-76.6 22.6 22.9-74.4-4-7.6c-17.6-29.4-26.9-63-26.9-97.6C44.5 141.4 125.1 61 224.9 61c50.2 0 97.4 19.5 133 55 35.6 35.6 55.2 82.9 55.2 133.2 0 103.7-84.4 189.2-188.2 189.2zm101.7-138.6c-5.6-2.8-33.1-16.3-38.1-18.1-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18.1-17.6 21.8-3.2 3.7-6.5 4.2-12.1 1.4-5.6-2.8-23.6-8.7-45-27.9-16.6-14.8-27.8-33.1-31.1-38.7-3.2-5.6-.3-8.6 2.5-11.4 2.6-2.6 5.6-6.8 8.4-10.2 2.8-3.7 3.7-6.5 5.6-10.7 1.9-3.7.9-8.4-.5-11.9-1.4-3.5-12.5-30.2-17.1-41.2-4.6-11-9.2-9.5-12.5-9.7-3.2-.2-6.8-.2-10.4-.2s-9.5 1.4-14.4 6.5c-5 5.1-19 18.6-19 45.3s19.5 52.5 22.2 56.1c2.8 3.7 38.4 58.6 92.9 82.2 13 5.6 23.2 9 31.1 11.5 13.1 4.2 25.1 3.6 34.5 2.1 10.5-1.6 33.1-13.5 37.7-26.6 4.6-13.1 4.6-24.3 3.2-26.6-1.3-2.2-5-3.6-10.6-6.4z" />
      </svg>
      WhatsApp
    </a>
  );
}
