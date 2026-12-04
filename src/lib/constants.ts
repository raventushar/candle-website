export const WHATSAPP_NUMBER = '919999999999';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const DEFAULT_WA_MESSAGE =
  "Hi Aura & Wick! I visited your website and would love to inquire about your candles";

export const INSTAGRAM_URL = 'https://instagram.com/auraandwick';

export const inquireAbout = (candleName: string) =>
  whatsappLink(
    `Hello Aura & Wick! I'd love to order / inquire about the "${candleName}" candle. Could you share availability and pricing?`
  );
