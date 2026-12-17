export const WHATSAPP_PHONE = "5511933821957";

export function whatsappUrl(keyword: string = "Smart IPTV BR"): string {
  const message = `Olá, Gostaria de falar sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}

<<<<<<< HEAD

export const CHECKOUT_URL = "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=smart-iptv-br";
=======
/** Checkout da área do cliente — destino dos botões de assinatura. */
export const CHECKOUT_URL = "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=smartiptvbr";
>>>>>>> dab20c7ea90719412b0332165f1a35c8065a66ea
