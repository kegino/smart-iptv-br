export const WHATSAPP_PHONE = "5511933821957";

export function whatsappUrl(keyword: string = "Smart IPTV BR"): string {
  const message = `Olá, Gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}

/** Checkout da área do cliente — destino dos botões de assinatura. */
export const CHECKOUT_URL = "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=smartiptvbr";
